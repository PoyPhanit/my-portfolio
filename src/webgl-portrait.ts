import * as THREE from 'three';
import vertexShader from './shaders/portrait.vert.glsl?raw';
import fragmentShader from './shaders/portrait.frag.glsl?raw';
import { PORTRAIT_BASE64 } from './portrait-data';

export interface PortraitStageOptions {
    containerId: string;
}

interface PortraitUniforms {
    [uniform: string]: THREE.IUniform<unknown>;
    uTime: THREE.IUniform<number>;
    uProgress: THREE.IUniform<number>;
    uMouse: THREE.IUniform<THREE.Vector2>;
    uEyeOffset: THREE.IUniform<THREE.Vector2>;
    uBlink: THREE.IUniform<number>;
}

type AnimState = 'idle' | 'exploding' | 'holding' | 'assembling';

export class WebGLHalftonePortrait {
    private container: HTMLElement | null;
    private canvas: HTMLCanvasElement | null = null;
    private scene: THREE.Scene;
    private camera: THREE.PerspectiveCamera;
    private renderer: THREE.WebGLRenderer | null = null;
    private mesh: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.ShaderMaterial> | null = null;
    private uniforms: PortraitUniforms;

    private worldHeight: number = 2.42;
    private targetMouse: THREE.Vector2 = new THREE.Vector2(0, 0);
    private targetEyeOffset: THREE.Vector2 = new THREE.Vector2(0, 0);

    private animState: AnimState = 'idle';
    private currentProgress: number = 0;
    private stateTimer: number = 0;
    private hasInitialAssembled: boolean = false;

    private clock: THREE.Clock = new THREE.Clock();
    private nextBlinkTime: number = 3.0;

    constructor(options: PortraitStageOptions) {
        this.container = document.getElementById(options.containerId);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
        this.camera.position.set(0, 0, 5.0);

        this.uniforms = {
            uTime: { value: 0 },
            uProgress: { value: 0 },
            uMouse: { value: new THREE.Vector2(0, 0) },
            uEyeOffset: { value: new THREE.Vector2(0, 0) },
            uBlink: { value: 0 }
        };

        if (this.container) {
            this.init();
        }
    }

    private init(): void {
        if (!this.container) return;

        document.getElementById('halftone-fullscreen-canvas')?.remove();

        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);

        const canvas = this.renderer.domElement;
        canvas.id = 'halftone-fullscreen-canvas';
        canvas.style.position = 'fixed';
        canvas.style.inset = '0';
        canvas.style.width = '100vw';
        canvas.style.height = '100vh';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '30';
        document.body.appendChild(canvas);
        this.canvas = canvas;

        this.buildFromPortraitData();
        this.bindEvents();
        this.animate();
    }

    private decodeBase64(b64: string): Uint8Array {
        const clean = b64.replace(/\s+/g, '');
        const validLen = Math.floor(clean.length / 4) * 4;
        const binary = window.atob(clean.slice(0, validLen));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes;
    }

    private buildFromPortraitData(): void {
        const bytes = this.decodeBase64(PORTRAIT_BASE64);
        const tripletCount = Math.floor(bytes.length / 3);
        if (tripletCount === 0) return;

        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;

        for (let i = 0; i < tripletCount; i++) {
            const x = bytes[i * 3];
            const y = bytes[i * 3 + 1];
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }

        const spanX = Math.max(1, maxX - minX);
        const spanY = Math.max(1, maxY - minY);
        const aspect = spanY / spanX;

        const worldWidth = this.worldHeight / aspect;
        const cellSize = this.worldHeight / spanY;

        const targetPositions: number[] = [];
        const scatterPositions: number[] = [];
        const scales: number[] = [];
        const randoms: number[] = [];
        const isPupils: number[] = [];
        const keepOnScatters: number[] = [];
        const normYs: number[] = [];

        for (let i = 0; i < tripletCount; i++) {
            const x = bytes[i * 3];
            const y = bytes[i * 3 + 1];
            const level = bytes[i * 3 + 2];

            const nx = (x - minX) / spanX;
            const ny = (y - minY) / spanY;

            const tx = (nx - 0.5) * worldWidth;
            const ty = (0.5 - ny) * this.worldHeight;
            targetPositions.push(tx, ty, 0);

            // ទីតាំងបែកហោះរសាត់ពេញអេក្រង់ទាំងមូល (ឆ្វេង-ស្តាំ និងលើ-ក្រោម)
            const sx = -6.2 + Math.random() * 9.0;
            const sy = -2.4 + Math.random() * 4.8;
            const sz = (Math.random() - 0.35) * 2.6;
            scatterPositions.push(sx, sy, sz);

            let dotScale = 0.25;
            if (level === 2) dotScale = 0.44;
            else if (level === 3) dotScale = 0.62;
            else if (level >= 4) dotScale = 0.68;
            scales.push(dotScale);

            randoms.push(Math.random());
            normYs.push(ny);

            // រក្សាទុកតែ ~28% នៃគ្រាប់សរុបពេលហោះពេញអេក្រង់ កុំឲ្យមើលទៅរញ៉េរញ៉ៃ
            keepOnScatters.push(Math.random() < 0.28 ? 0.92 : 0.0);

            const isLeftPupil = Math.abs(nx - 0.248) < 0.023 && Math.abs(ny - 0.298) < 0.012;
            const isRightPupil = Math.abs(nx - 0.429) < 0.023 && Math.abs(ny - 0.290) < 0.012;
            isPupils.push(isLeftPupil || isRightPupil ? 1.0 : 0.0);
        }

        const geometry = new THREE.PlaneGeometry(cellSize, cellSize);
        geometry.setAttribute('aTargetPos', new THREE.InstancedBufferAttribute(new Float32Array(targetPositions), 3));
        geometry.setAttribute('aScatterPos', new THREE.InstancedBufferAttribute(new Float32Array(scatterPositions), 3));
        geometry.setAttribute('aScale', new THREE.InstancedBufferAttribute(new Float32Array(scales), 1));
        geometry.setAttribute('aRandom', new THREE.InstancedBufferAttribute(new Float32Array(randoms), 1));
        geometry.setAttribute('aIsPupil', new THREE.InstancedBufferAttribute(new Float32Array(isPupils), 1));
        geometry.setAttribute('aKeepOnScatter', new THREE.InstancedBufferAttribute(new Float32Array(keepOnScatters), 1));
        geometry.setAttribute('aNormY', new THREE.InstancedBufferAttribute(new Float32Array(normYs), 1));

        const material = new THREE.ShaderMaterial({
            uniforms: this.uniforms,
            vertexShader,
            fragmentShader,
            transparent: true,
            depthWrite: false
        });

        this.mesh = new THREE.InstancedMesh(geometry, material, tripletCount);
        this.mesh.frustumCulled = false;

        const dummy = new THREE.Object3D();
        for (let i = 0; i < tripletCount; i++) {
            dummy.updateMatrix();
            this.mesh.setMatrixAt(i, dummy.matrix);
        }

        this.scene.add(this.mesh);
    }

    private bindEvents(): void {
        window.addEventListener('mousemove', (event: MouseEvent) => {
            if (!this.container) return;
            const rect = this.container.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width * 0.34;
            const eyeCenterY = rect.top + rect.height * 0.30;

            const dx = Math.max(-1, Math.min(1, (event.clientX - eyeCenterX) / (window.innerWidth * 0.45)));
            const dy = Math.max(-1, Math.min(1, -(event.clientY - eyeCenterY) / (window.innerHeight * 0.45)));

            this.targetMouse.set(dx, dy);
            this.targetEyeOffset.set(dx * 0.026, dy * 0.014);
        });

        // ចុចលើរូបភាព៖ ផ្ទុះបែកពេញអេក្រង់ -> អណ្តែតមួយសន្ទុះ -> ហោះមកផ្គុំវិញ
        if (this.container) {
            this.container.addEventListener('click', () => {
                this.animState = 'exploding';
                this.stateTimer = 0;
            });
        }

        window.addEventListener('resize', () => {
            if (!this.renderer) return;
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        if (this.container && typeof IntersectionObserver !== 'undefined') {
            const observer = new IntersectionObserver(
                (entries) => {
                    const entry = entries[0];
                    if (entry.isIntersecting && !this.hasInitialAssembled) {
                        this.hasInitialAssembled = true;
                        this.currentProgress = 0;
                        this.animState = 'assembling';
                    } else if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) {
                        this.hasInitialAssembled = false;
                        this.currentProgress = 0;
                        this.animState = 'idle';
                    }
                },
                { threshold: 0.15 }
            );
            observer.observe(this.container);
        } else {
            this.animState = 'assembling';
        }
    }

    private animate = (): void => {
        requestAnimationFrame(this.animate);
        if (!this.renderer || !this.mesh || !this.container || !this.canvas) return;

        const dt = Math.min(this.clock.getDelta(), 0.05);
        const elapsed = this.clock.elapsedTime;

        // តម្រឹមទីតាំង 3D ឲ្យត្រូវនឹងប្រអប់ #ts-webgl-stage លើអេក្រង់ជានិច្ច
        const rect = this.container.getBoundingClientRect();
        const isOffScreen = rect.bottom < -120 || rect.top > window.innerHeight + 120;
        if (isOffScreen) {
            if (this.canvas.style.visibility !== 'hidden') {
                this.canvas.style.visibility = 'hidden';
            }
            return;
        }
        if (this.canvas.style.visibility !== 'visible') {
            this.canvas.style.visibility = 'visible';
        }

        const vFov = THREE.MathUtils.degToRad(this.camera.fov);
        const visibleHeight = 2 * Math.tan(vFov * 0.5) * this.camera.position.z;
        const visibleWidth = visibleHeight * this.camera.aspect;

        const targetWorldHeight = (rect.height / window.innerHeight) * visibleHeight;
        const scale = targetWorldHeight / this.worldHeight;
        this.mesh.scale.setScalar(scale);

        const centerX = rect.left + rect.width * 0.5;
        const centerY = rect.top + rect.height * 0.5;
        const ndcX = (centerX / window.innerWidth) * 2 - 1;
        const ndcY = -(centerY / window.innerHeight) * 2 + 1;

        this.mesh.position.set(
            ndcX * (visibleWidth * 0.5),
            ndcY * (visibleHeight * 0.5),
            0
        );

        // គ្រប់គ្រងចលនា ៣ ដំណាក់កាល (ផ្ទុះចេញ -> ឈប់មួយសន្ទុះ -> ផ្គុំវិញ)
        if (this.animState === 'exploding') {
            this.currentProgress = Math.max(0, this.currentProgress - dt * 1.45);
            if (this.currentProgress <= 0.001) {
                this.currentProgress = 0;
                this.animState = 'holding';
                this.stateTimer = 0;
            }
        } else if (this.animState === 'holding') {
            this.stateTimer += dt;
            if (this.stateTimer >= 0.65) {
                this.animState = 'assembling';
            }
        } else if (this.animState === 'assembling') {
            this.currentProgress += (1 - this.currentProgress) * Math.min(1, dt * 2.4);
            if (this.currentProgress > 0.998) {
                this.currentProgress = 1;
                this.animState = 'idle';
            }
        }

        this.uniforms.uTime.value = elapsed;
        this.uniforms.uProgress.value = this.currentProgress;
        this.uniforms.uMouse.value.lerp(this.targetMouse, 0.08);
        this.uniforms.uEyeOffset.value.lerp(this.targetEyeOffset, 0.14);

        // ចលនាព្រិចភ្នែកស្វ័យប្រវត្តិ
        if (elapsed > this.nextBlinkTime) {
            const blinkPhase = (elapsed - this.nextBlinkTime) / 0.15;
            if (blinkPhase <= 1.0) {
                this.uniforms.uBlink.value = Math.sin(blinkPhase * Math.PI);
            } else {
                this.uniforms.uBlink.value = 0;
                this.nextBlinkTime = elapsed + 2.8 + Math.random() * 2.5;
            }
        }

        this.mesh.rotation.y = this.uniforms.uMouse.value.x * 0.11;
        this.mesh.rotation.x = -this.uniforms.uMouse.value.y * 0.07;

        this.renderer.render(this.scene, this.camera);
    };
}