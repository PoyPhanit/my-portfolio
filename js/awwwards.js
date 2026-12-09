(function initAwwwardsEngine() {
    // ============================================================
    // ១. LENIS SMOOTH SCROLL + ភ្ជាប់ជាមួយ GSAP SCROLLTRIGGER
    // ============================================================
    let lenis = null;

    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 0.95,
            touchMultiplier: 1.5
        });

        // ផ្អាក Scroll ពេល Preloader កំពុងរាប់លេខ ហើយបើកវិញភ្លាមពេល Preloader ចប់
        if (document.body.classList.contains('is-loading')) {
            lenis.stop();
            const bodyObserver = new MutationObserver(() => {
                if (!document.body.classList.contains('is-loading')) {
                    lenis.start();
                    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
                    bodyObserver.disconnect();
                }
            });
            bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        }

        if (typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });
            gsap.ticker.lagSmoothing(0);
        } else {
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }

        // ធ្វើឲ្យប៊ូតុងចុចលោតទៅផ្នែកនីមួយៗ (#about, #work, #top...) រំកិលយ៉ាងរលូន
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId && targetId.length > 1) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        lenis.scrollTo(targetEl, { offset: 0, duration: 1.4 });
                    }
                }
            });
        });
    }

    // ============================================================
    // ២. SPLITTYPE KINETIC TYPOGRAPHY (អក្សរលោតម្តងមួយតួៗពេល Scroll)
    // ============================================================
    if (typeof SplitType !== 'undefined' && typeof gsap !== 'undefined') {
        const splitTargets = document.querySelectorAll('.about-statement, .featured-big-title, .footer-big-title');

        splitTargets.forEach((heading) => {
            const split = new SplitType(heading, { types: 'words, chars' });

            gsap.from(split.chars, {
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 84%',
                    toggleActions: 'play none none none'
                },
                yPercent: 110,
                opacity: 0,
                rotateZ: 3,
                duration: 0.75,
                stagger: 0.015,
                ease: 'power3.out'
            });
        });
    }

    // ============================================================
    // ៣. THREE.JS + GLSL CUSTOM SHADER (រលកទឹក & RGB SHIFT លើរូបភាព)
    // ============================================================
    if (typeof THREE !== 'undefined') {
        const vertexShader = `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `;

        const fragmentShader = `
            uniform sampler2D uTexture;
            uniform vec2 uMouse;
            uniform float uHover;
            uniform float uTime;
            uniform vec2 uResolution;
            uniform vec2 uImageRes;
            varying vec2 vUv;

            // គណនាឲ្យរូបភាពត្រូវខ្នាត object-fit: cover ជានិច្ច
            vec2 getCoverUv(vec2 uv, vec2 res, vec2 imgRes) {
                float rs = res.x / max(res.y, 1.0);
                float ri = imgRes.x / max(imgRes.y, 1.0);
                vec2 newUv = rs < ri ? vec2(imgRes.x * res.y / imgRes.y, res.y) : vec2(res.x, imgRes.y * res.x / imgRes.x);
                vec2 offset = (rs < ri ? vec2((newUv.x - res.x) / 2.0, 0.0) : vec2(0.0, (newUv.y - res.y) / 2.0)) / newUv;
                return uv * res / newUv + offset;
            }

            void main() {
                vec2 uv = getCoverUv(vUv, uResolution, uImageRes);

                // ចម្ងាយពីទីតាំង Mouse ទៅកាន់ចំណុចនីមួយៗលើរូបភាព
                float dist = distance(vUv, uMouse);
                float rippleMask = smoothstep(0.48, 0.0, dist) * uHover;

                // បង្កើតរលកទឹក និងការទាញរូបតាម Mouse
                float wave = sin(dist * 26.0 - uTime * 5.5) * 0.018 * rippleMask;
                vec2 dir = normalize(vUv - uMouse + 0.0001);
                vec2 distortedUv = uv + dir * wave;

                // បំបែកពន្លឺពណ៌ក្រហម-ខៀវ (Chromatic RGB Shift) ត្រង់កន្លែងរលក
                float rgbOffset = wave * 1.45;
                float r = texture2D(uTexture, distortedUv + vec2(rgbOffset, 0.0)).r;
                float g = texture2D(uTexture, distortedUv).g;
                float b = texture2D(uTexture, distortedUv - vec2(rgbOffset, 0.0)).b;

                gl_FragColor = vec4(r, g, b, 1.0);
            }
        `;

        const shaderContainers = document.querySelectorAll('.about-img-box, .about-small-img, .featured-media-box');
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');

        shaderContainers.forEach((container) => {
            const img = container.querySelector('img');
            if (!img) return;

            container.classList.add('webgl-shader-wrap');

            loader.load(
                img.src,
                (texture) => {
                    texture.minFilter = THREE.LinearFilter;
                    texture.magFilter = THREE.LinearFilter;

                    const scene = new THREE.Scene();
                    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 1);

                    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
                    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                    renderer.domElement.className = 'webgl-shader-canvas';
                    container.appendChild(renderer.domElement);

                    const uniforms = {
                        uTexture: { value: texture },
                        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
                        uHover: { value: 0.0 },
                        uTime: { value: 0.0 },
                        uResolution: { value: new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1) },
                        uImageRes: { value: new THREE.Vector2(texture.image.width || 1, texture.image.height || 1) }
                    };

                    const geometry = new THREE.PlaneGeometry(1, 1);
                    const material = new THREE.ShaderMaterial({
                        uniforms,
                        vertexShader,
                        fragmentShader,
                        transparent: true
                    });

                    const mesh = new THREE.Mesh(geometry, material);
                    scene.add(mesh);

                    let targetHover = 0;
                    const targetMouse = new THREE.Vector2(0.5, 0.5);

                    const updateSize = () => {
                        const w = container.clientWidth || 1;
                        const h = container.clientHeight || 1;
                        renderer.setSize(w, h, false);
                        uniforms.uResolution.value.set(w, h);
                    };
                    updateSize();

                    if (typeof ResizeObserver !== 'undefined') {
                        new ResizeObserver(updateSize).observe(container);
                    } else {
                        window.addEventListener('resize', updateSize);
                    }

                    container.addEventListener('mouseenter', () => {
                        targetHover = 1;
                    });

                    container.addEventListener('mouseleave', () => {
                        targetHover = 0;
                    });

                    container.addEventListener('mousemove', (e) => {
                        const rect = container.getBoundingClientRect();
                        const x = (e.clientX - rect.left) / rect.width;
                        const y = 1.0 - (e.clientY - rect.top) / rect.height;
                        targetMouse.set(x, y);
                    });

                    const clock = new THREE.Clock();
                    function renderShader() {
                        uniforms.uTime.value = clock.getElapsedTime();
                        uniforms.uHover.value += (targetHover - uniforms.uHover.value) * 0.09;
                        uniforms.uMouse.value.lerp(targetMouse, 0.12);

                        // Render តែពេលកំពុងដាក់ Mouse លើ ឬកំពុងរលាយចេញ ដើម្បីសន្សំកម្លាំង GPU
                        if (uniforms.uHover.value > 0.002 || targetHover > 0) {
                            renderer.domElement.style.opacity = '1';
                            renderer.render(scene, camera);
                        } else {
                            renderer.domElement.style.opacity = '0';
                        }

                        requestAnimationFrame(renderShader);
                    }
                    renderShader();
                },
                undefined,
                () => {
                    // បើរូបភាពជាប់ CORS ទុក <img> ធម្មតាឲ្យបង្ហាញដដែលដោយគ្មាន Error
                }
            );
        });
    }

    // ============================================================
    // ៤. CUSTOM MAGNETIC CURSOR
    // ============================================================
    if (window.matchMedia('(hover: hover)').matches && window.innerWidth > 900) {
        const cursor = document.createElement('div');
        cursor.className = 'awwwards-cursor';
        cursor.innerHTML = '<span class="awwwards-cursor-text">VIEW</span>';
        document.body.appendChild(cursor);

        let mouseX = -100, mouseY = -100;
        let curX = -100, curY = -100;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            curX += (mouseX - curX) * 0.18;
            curY += (mouseY - curY) * 0.18;
            cursor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        document.addEventListener('mouseover', (e) => {
            const mediaTarget = e.target.closest('.filmstrip-card, .globe-card, .featured-media-box, .about-img-box, .about-small-img');
            const linkTarget = e.target.closest('a, button, .service-row');

            if (mediaTarget) {
                cursor.classList.add('is-media');
                cursor.classList.remove('is-link');
            } else if (linkTarget) {
                cursor.classList.add('is-link');
                cursor.classList.remove('is-media');
            } else {
                cursor.classList.remove('is-media', 'is-link');
            }
        });
    }
})();