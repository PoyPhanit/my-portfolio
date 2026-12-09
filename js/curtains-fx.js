(function initCurtainsWebGL() {
    if (typeof Curtains === 'undefined' || window.innerWidth <= 900) return;

    // ១. បង្កើតផ្ទាំង WebGL Canvas ថ្លាពេញអេក្រង់ដោយស្វ័យប្រវត្តិ
    let canvasContainer = document.getElementById('curtains-canvas');
    if (!canvasContainer) {
        canvasContainer = document.createElement('div');
        canvasContainer.id = 'curtains-canvas';
        document.body.appendChild(canvasContainer);
    }

    const curtains = new Curtains({
        container: canvasContainer,
        watchScroll: true,
        pixelRatio: Math.min(1.5, window.devicePixelRatio || 1)
    });

    curtains.onError(() => {
        // បើឧបករណ៍មិនគាំទ្រ WebGL ទុករូបភាពដើមឲ្យបង្ហាញដដែល
        document.querySelectorAll('.curtains-plane').forEach((el) => {
            el.classList.remove('is-webgl-ready');
        });
    });

    // ២. GLSL Shaders សម្រាប់ធ្វើឲ្យរូបភាពកោង 3D តាមល្បឿន Scroll និងរលកពេលដាក់ Mouse លើ
    const vertexShader = `
        precision mediump float;

        attribute vec3 aVertexPosition;
        attribute vec2 aTextureCoord;

        uniform mat4 uMVMatrix;
        uniform mat4 uPMatrix;
        uniform mat4 planeTextureMatrix;

        uniform float uTime;
        uniform float uScrollVelocity;
        uniform vec2 uMouse;
        uniform float uHover;

        varying vec3 vVertexPosition;
        varying vec2 vTextureCoord;

        void main() {
            vec3 vertexPosition = aVertexPosition;

            // កោងផ្ទាំងរូបភាព 3D តាមល្បឿនអូស Scroll
            float curve = sin(vertexPosition.y * 3.141592) * uScrollVelocity * 0.14;
            vertexPosition.z += curve;
            vertexPosition.y += sin(vertexPosition.x * 3.141592) * uScrollVelocity * 0.035;

            // រលកស្រាលៗពេលដាក់ Mouse លើ
            float dist = distance(aTextureCoord, uMouse);
            float ripple = sin(dist * 18.0 - uTime * 4.5) * exp(-dist * 3.5) * 0.045 * uHover;
            vertexPosition.z += ripple;

            gl_Position = uPMatrix * uMVMatrix * vec4(vertexPosition, 1.0);

            vTextureCoord = (planeTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
            vVertexPosition = vertexPosition;
        }
    `;

    const fragmentShader = `
        precision mediump float;

        varying vec3 vVertexPosition;
        varying vec2 vTextureCoord;

        uniform sampler2D planeTexture;
        uniform float uScrollVelocity;
        uniform float uHover;

        void main() {
            vec2 uv = vTextureCoord;

            // បំបែកពន្លឺពណ៌ក្រហម-ខៀវ (RGB Shift) តិចៗពេលអូស Scroll លឿន ឬដាក់ Mouse លើ
            float shift = (abs(uScrollVelocity) * 0.007) + (uHover * 0.0035);

            float r = texture2D(planeTexture, uv + vec2(0.0, shift)).r;
            float g = texture2D(planeTexture, uv).g;
            float b = texture2D(planeTexture, uv - vec2(0.0, shift)).b;

            gl_FragColor = vec4(r, g, b, 1.0);
        }
    `;

    // ៣. តាមដានល្បឿនអូស Scroll ទូទាំងទំព័រ
    let targetVelocity = 0;
    let currentVelocity = 0;

    curtains.onScroll(() => {
        const deltas = curtains.getScrollDeltas();
        targetVelocity = Math.max(-2.5, Math.min(2.5, deltas.y * 0.035));
    });

    // ៤. ភ្ជាប់រូបភាពធំៗក្នុង ABOUT និង WORK ទៅកាន់ Curtains WebGL Planes
    const planeElements = document.querySelectorAll('.about-img-box, .about-small-img');

    planeElements.forEach((planeEl) => {
        const img = planeEl.querySelector('img');
        if (!img) return;

        // ដក Canvas ចាស់ចេញបើមាន ដើម្បីកុំឲ្យត្រួតគ្នា
        const oldCanvas = planeEl.querySelector('.webgl-shader-canvas');
        if (oldCanvas) oldCanvas.remove();

        planeEl.classList.add('curtains-plane');
        img.setAttribute('data-sampler', 'planeTexture');
        img.crossOrigin = 'anonymous';

        const params = {
            vertexShader,
            fragmentShader,
            widthSegments: 24,
            heightSegments: 24,
            uniforms: {
                time: { name: 'uTime', type: '1f', value: 0 },
                scrollVelocity: { name: 'uScrollVelocity', type: '1f', value: 0 },
                mouse: { name: 'uMouse', type: '2f', value: [0.5, 0.5] },
                hover: { name: 'uHover', type: '1f', value: 0 }
            }
        };

        const plane = new curtains.addPlane(planeEl, params);

        let targetHover = 0;
        let mouseX = 0.5;
        let mouseY = 0.5;

        planeEl.addEventListener('mouseenter', () => {
            targetHover = 1;
        });

        planeEl.addEventListener('mouseleave', () => {
            targetHover = 0;
        });

        planeEl.addEventListener('mousemove', (e) => {
            const rect = planeEl.getBoundingClientRect();
            mouseX = (e.clientX - rect.left) / Math.max(rect.width, 1);
            mouseY = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
        });

        plane.onReady(() => {
            planeEl.classList.add('is-webgl-ready');
        });

        plane.onError(() => {
            planeEl.classList.remove('is-webgl-ready');
        });

        plane.onRender(() => {
            currentVelocity += (targetVelocity - currentVelocity) * 0.1;
            targetVelocity *= 0.9;

            plane.uniforms.time.value += 0.025;
            plane.uniforms.scrollVelocity.value = currentVelocity;
            plane.uniforms.hover.value += (targetHover - plane.uniforms.hover.value) * 0.08;
            plane.uniforms.mouse.value = [mouseX, mouseY];
        });
    });
})();