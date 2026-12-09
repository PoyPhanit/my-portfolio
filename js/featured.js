(function initFeaturedShowcase() {
    const pinStage = document.getElementById('featured-pin-stage');
    const mediaBox = document.getElementById('featured-media-box');
    const leftContent = document.getElementById('featured-left-content');
    const logoItems = gsap.utils.toArray('.featured-logo-item');
    const aboutParas = gsap.utils.toArray('.about-fade-para');

    // ចលនាបង្ហាញអត្ថបទក្នុងផ្នែក (01) ABOUT
    if (aboutParas.length > 0) {
        gsap.from(aboutParas, {
            scrollTrigger: {
                trigger: ".about-bottom-grid",
                start: "top 78%"
            },
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.16,
            ease: "power2.out"
        });
    }

    if (!pinStage || !mediaBox || !leftContent) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
        // state.p រត់ពី 0 -> 1 ដោយរលូន៖
        // - 0.00 -> 0.62៖ រួមតូចបណ្តើរៗតាំងពីពេលអូសជិតដល់បាតផ្នែក (មុនពេល Pin)
        // - 0.62 -> 1.00៖ បន្តរួមចូលជ្រុងក្រោម-ស្តាំ និងបង្ហាញតារាងស្ថាប័នទាំង ៦
        const state = { p: 0 };

        function renderFeaturedDock() {
            const p = state.p;
            const eased = p * p * (3 - 2 * p); // smoothstep

            // ទំហំ និងទីតាំងរូបភាព៖ 100% -> 39% និងរំកិលចុះក្រោមបន្តិច (top: 50% -> 56%)
            const widthPct = 100 - eased * 61;     // 100% -> 39%
            const heightVh = 76 - eased * 35;      // 76vh -> 41vh
            const topPct = 50 + eased * 6;         // 50% -> 56%

            mediaBox.style.width = `${widthPct.toFixed(2)}%`;
            mediaBox.style.height = `${heightVh.toFixed(2)}vh`;
            mediaBox.style.top = `${topPct.toFixed(2)}%`;

            // អត្ថបទខាងឆ្វេងចាប់ផ្តើមលេចឡើងពេលរូបរួមបានប្រហែលពាក់កណ្តាល (p = 0.38 -> 0.78)
            const leftT = Math.max(0, Math.min(1, (p - 0.38) / 0.40));
            leftContent.style.opacity = leftT.toFixed(3);
            leftContent.style.transform = `translate3d(0px, ${((1 - leftT) * 26).toFixed(1)}px, 0px)`;

            // ឈ្មោះស្ថាប័នទាំង ៦ លេចឡើងម្តងមួយៗ (p = 0.52 -> 0.92)
            logoItems.forEach((item, idx) => {
                const itemStart = 0.52 + idx * 0.045;
                const itemT = Math.max(0, Math.min(1, (p - itemStart) / 0.16));
                item.style.opacity = itemT.toFixed(3);
                item.style.transform = `translate3d(0px, ${((1 - itemT) * 14).toFixed(1)}px, 0px)`;
            });
        }

        renderFeaturedDock();

        // ដំណាក់កាលទី ១៖ ពេលអូសចុះមកជិតដល់បាតផ្នែក រូបភាពចាប់ផ្តើមរួមតូចបណ្តើរៗភ្លាម (0 -> 0.62)
        gsap.to(state, {
            p: 0.62,
            ease: "none",
            onUpdate: renderFeaturedDock,
            scrollTrigger: {
                trigger: "#featured-pin-stage",
                start: "top 68%",
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true
            }
        });

        // ដំណាក់កាលទី ២៖ ដល់បាតផ្នែកពេញអេក្រង់ រួមចូលជ្រុងស្តាំពេញលេញ (0.62 -> 1) រួចឈប់មួយភ្លែត
        const pinTl = gsap.timeline({
            scrollTrigger: {
                trigger: "#featured-pin-stage",
                start: "top top",
                end: "+=125%",
                pin: true,
                scrub: 0.35,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });

        pinTl
            .fromTo(state,
                { p: 0.62 },
                {
                    p: 1,
                    duration: 0.65,
                    ease: "none",
                    immediateRender: false,
                    onUpdate: renderFeaturedDock
                }
            )
            .to({}, { duration: 0.35 });
    });

    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.sort();
    }
})();