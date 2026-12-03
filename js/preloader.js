(function initPreloader() {
    const preloader = document.getElementById('site-preloader');
    const counterEl = document.getElementById('pl-counter');
    const tileGrid = document.getElementById('pl-tile-grid');
    const progressFill = document.getElementById('pl-progress-fill');
    const portraitWrap = preloader ? preloader.querySelector('.pl-portrait-wrap') : null;
    const portraitImg = preloader ? preloader.querySelector('.pl-portrait-img') : null;

    if (!preloader || !counterEl || !tileGrid) {
        document.body.classList.remove('is-loading');
        return;
    }

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // ១. បង្កើតស្រទាប់រូបភាពកាត់ចំណិត Scanlines និង Tracking Bar សម្រាប់ឆក់ដូចទូរទស្សន៍ដាច់ប៉ុស្តិ៍
    let sliceA = null;
    let sliceB = null;
    let trackingBar = null;

    if (portraitWrap && portraitImg) {
        sliceA = portraitImg.cloneNode(true);
        sliceA.className = 'pl-glitch-slice';

        sliceB = portraitImg.cloneNode(true);
        sliceB.className = 'pl-glitch-slice';

        const scanlines = document.createElement('div');
        scanlines.className = 'pl-scanlines';

        trackingBar = document.createElement('div');
        trackingBar.className = 'pl-tracking-bar';

        portraitWrap.appendChild(sliceA);
        portraitWrap.appendChild(sliceB);
        portraitWrap.appendChild(scanlines);
        portraitWrap.appendChild(trackingBar);
    }

    // ២. បង្កើតក្រឡាការ៉េខ្មៅ 25 ដុំ (5 x 5)
    const totalTiles = 25;
    const tiles = [];
    for (let i = 0; i < totalTiles; i++) {
        const tile = document.createElement('div');
        tile.className = 'pl-tile';
        tileGrid.appendChild(tile);
        tiles.push(tile);
    }

    let currentPercent = 0;

    // ៣. ចលនាឆក់ៗញាប់ដូចអេក្រង់ទូរទស្សន៍បាត់សេវា (រត់រៀងរាល់ 55ms)
    const glitchInterval = setInterval(() => {
        if (!portraitWrap) return;

        // កាត់បន្ថយការឆក់បន្តិចនៅពេលជិតដល់ 100% ដើម្បីឲ្យរូបច្បាស់មុន Fade Out
        const isStabilizing = currentPercent >= 93;

        if (isStabilizing) {
            portraitWrap.style.transform = 'translate3d(0, 0, 0) skewX(0deg)';
            portraitWrap.style.opacity = '1';
            if (sliceA) sliceA.style.opacity = '0';
            if (sliceB) sliceB.style.opacity = '0';
            if (trackingBar) trackingBar.style.opacity = '0';
            tiles.forEach(t => t.classList.add('revealed'));
            return;
        }

        // ក. លោតបិទបើកក្រឡាការ៉េខ្មៅឆក់ៗតាមភាគរយ
        const revealRatio = 0.25 + (currentPercent / 100) * 0.68;
        tiles.forEach((tile) => {
            if (Math.random() < revealRatio) {
                tile.classList.add('revealed');
            } else {
                tile.classList.remove('revealed');
            }
        });

        // ខ. ឆក់រូបភាពកាត់ទទឹង (Horizontal Tear & Sync Jitter)
        const triggerShock = Math.random() < 0.72;
        if (triggerShock) {
            const jx = (Math.random() - 0.5) * 14;
            const jy = (Math.random() - 0.5) * 6;
            const skew = (Math.random() - 0.5) * 5;
            portraitWrap.style.transform = `translate3d(${jx.toFixed(1)}px, ${jy.toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg)`;
            portraitWrap.style.opacity = Math.random() < 0.14 ? '0.32' : '1'; // ភ្លឹបងងឹតមួយភ្លែតដូចដាច់ភ្លើង

            if (sliceA) {
                const top1 = Math.floor(Math.random() * 65);
                const h1 = 8 + Math.floor(Math.random() * 18);
                const shift1 = (Math.random() - 0.5) * 34;
                sliceA.style.clipPath = `inset(${top1}% 0 ${100 - top1 - h1}% 0)`;
                sliceA.style.transform = `translateX(${shift1.toFixed(1)}px)`;
                sliceA.style.opacity = '0.85';
            }

            if (sliceB) {
                const top2 = Math.floor(Math.random() * 75);
                const h2 = 5 + Math.floor(Math.random() * 14);
                const shift2 = (Math.random() - 0.5) * 38;
                sliceB.style.clipPath = `inset(${top2}% 0 ${100 - top2 - h2}% 0)`;
                sliceB.style.transform = `translateX(${shift2.toFixed(1)}px)`;
                sliceB.style.opacity = '0.75';
            }

            if (trackingBar && Math.random() < 0.65) {
                trackingBar.style.top = `${Math.floor(Math.random() * 92)}%`;
                trackingBar.style.height = `${3 + Math.floor(Math.random() * 10)}px`;
                trackingBar.style.opacity = '0.85';
            }
        } else {
            portraitWrap.style.transform = 'translate3d(0, 0, 0) skewX(0deg)';
            portraitWrap.style.opacity = '1';
            if (sliceA) sliceA.style.opacity = '0';
            if (sliceB) sliceB.style.opacity = '0';
            if (trackingBar) trackingBar.style.opacity = '0';
        }
    }, 55);

    // ៤. រាប់លេខ 0 ដល់ 100 ហើយ Fade Out ពេលគ្រប់ 100%
    const duration = 2500;
    const startTime = performance.now();

    function easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function updateLoader(now) {
        const elapsed = now - startTime;
        const rawProgress = Math.min(1, elapsed / duration);
        const easedProgress = easeInOutCubic(rawProgress);
        currentPercent = Math.round(easedProgress * 100);

        counterEl.textContent = currentPercent;

        if (progressFill) {
            progressFill.style.width = `${(easedProgress * 100).toFixed(1)}%`;
        }

        if (rawProgress < 1) {
            requestAnimationFrame(updateLoader);
        } else {
            // ឈប់ការឆក់ និងបង្ហាញ 100% ច្បាស់មួយភ្លែត (380ms) មុននឹង Fade Out
            clearInterval(glitchInterval);
            if (portraitWrap) {
                portraitWrap.style.transform = 'translate3d(0, 0, 0) skewX(0deg)';
                portraitWrap.style.opacity = '1';
            }
            if (sliceA) sliceA.style.opacity = '0';
            if (sliceB) sliceB.style.opacity = '0';
            if (trackingBar) trackingBar.style.opacity = '0';
            tiles.forEach(t => t.classList.add('revealed'));

            setTimeout(() => {
                preloader.classList.add('is-done'); // ចាប់ផ្តើម Fade Out ទៅ 0
                document.body.classList.remove('is-loading');

                setTimeout(() => {
                    if (typeof ScrollTrigger !== 'undefined') {
                        ScrollTrigger.refresh();
                    }
                    preloader.remove();
                }, 920);
            }, 380);
        }
    }

    requestAnimationFrame(updateLoader);
})();