// ============================================================
// បញ្ជីរូបភាពបន្ថែមសម្រាប់ 3D DIAGONAL FILMSTRIP (ដូរ ឬថែមរូបនៅទីនេះ)
// ============================================================
const filmstripProjects = [
    {
        title: "ANGKOR DAWN MIST",
        category: "PHOTOGRAPHY",
        year: "2026",
        portrait: false,
        image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=900&auto=format&fit=crop",
        description: "Early morning light breaking through ancient temple corridors in Siem Reap."
    },
    {
        title: "MONOCHROME EDITORIAL",
        category: "GRAPHIC DESIGN",
        year: "2026",
        portrait: true,
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=900&auto=format&fit=crop",
        description: "High-contrast Swiss typographic poster study exploring bold visual hierarchy."
    },
    {
        title: "STREET NEON REFLECTIONS",
        category: "PHOTOGRAPHY",
        year: "2025",
        portrait: false,
        image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=900&auto=format&fit=crop",
        description: "Cinematic night street photography capturing warm neon reflections after rain."
    },
    {
        title: "STUDIO PORTRAIT SERIES",
        category: "PHOTOGRAPHY",
        year: "2026",
        portrait: true,
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=900&auto=format&fit=crop",
        description: "Intimate studio portrait focusing on natural expression and dramatic key lighting."
    },
    {
        title: "MINIMAL BRAND IDENTITY",
        category: "GRAPHIC DESIGN",
        year: "2026",
        portrait: false,
        image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=900&auto=format&fit=crop",
        description: "Complete brand system, tactile packaging, and modern visual guidelines."
    },
    {
        title: "FOREST CANOPY LIGHT",
        category: "PHOTOGRAPHY",
        year: "2025",
        portrait: false,
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=900&auto=format&fit=crop",
        description: "Atmospheric nature frame exploring deep emerald shadows and soft sunbeams."
    },
    {
        title: "ARCHITECTURAL GEOMETRY",
        category: "PHOTOGRAPHY",
        year: "2025",
        portrait: true,
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=900&auto=format&fit=crop",
        description: "Clean structural lines and symmetry captured against clear sky contrast."
    },
    {
        title: "ABSTRACT 3D ARTWORK",
        category: "GRAPHIC DESIGN",
        year: "2026",
        portrait: false,
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=900&auto=format&fit=crop",
        description: "Experimental color gradients and fluid forms designed for digital campaigns."
    },
    {
        title: "GOLDEN HOUR HORIZON",
        category: "PHOTOGRAPHY",
        year: "2025",
        portrait: false,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop",
        description: "Color grading study balancing warm amber highlights with deep twilight tones."
    },
    {
        title: "CREATIVE CRAFT & LENS",
        category: "PHOTOGRAPHY",
        year: "2026",
        portrait: true,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=900&auto=format&fit=crop",
        description: "Documentary frame highlighting hands-on artistry and visual storytelling."
    }
];

(function initFilmstripGallery() {
    const section = document.getElementById('archive-filmstrip');
    const stage = document.getElementById('filmstrip-stage');
    const intro = document.getElementById('filmstrip-intro');
    const introInner = document.getElementById('filmstrip-intro-inner');
    const vfLeft = document.getElementById('vf-left');
    const vfRight = document.getElementById('vf-right');

    if (!section || !stage) return;

    // ១. បង្កើតបន្ទាត់ក្រិតកាមេរ៉ាសងខាង (២១ កាំ ដោយកាំកណ្តាលជាពណ៌ក្រហម)
    const totalTicks = 21;
    const centerTick = Math.floor(totalTicks / 2);

    [vfLeft, vfRight].forEach(container => {
        if (!container) return;
        for (let i = 0; i < totalTicks; i++) {
            const tick = document.createElement('span');
            if (i === centerTick) {
                tick.className = 'vf-tick center-red';
            } else if (i % 5 === 0) {
                tick.className = 'vf-tick major';
            } else {
                tick.className = 'vf-tick';
            }
            container.appendChild(tick);
        }
    });

    // ២. បង្កើតកាតរូបភាពទាំងអស់
    const cards = filmstripProjects.map((project, index) => {
        const card = document.createElement('div');
        card.className = project.portrait ? 'filmstrip-card portrait-card' : 'filmstrip-card';
        card.innerHTML = `<img src="${project.image}" alt="${project.title}">`;

        card.addEventListener('click', () => {
            if (typeof openProjectModal === 'function') {
                openProjectModal(project);
            }
        });

        stage.appendChild(card);
        return { el: card, index };
    });

    // ៣. គណនាទីតាំង និងភាពកោង 3D តាមខ្សែបន្ទាត់បញ្ឆិត (លើ-ឆ្វេង ទៅ ក្រោម-ស្តាំ)
    const state = { pos: -2.6 };

    function renderFilmstrip() {
        const isMobile = window.innerWidth < 768;
        const stepX = isMobile ? 165 : Math.min(285, window.innerWidth * 0.20);
        const stepY = isMobile ? 130 : Math.min(205, window.innerHeight * 0.21);

        cards.forEach(({ el, index }) => {
            const d = index - state.pos;
            const absD = Math.abs(d);

            if (absD > 4.2) {
                el.style.opacity = '0';
                el.style.pointerEvents = 'none';
                return;
            }

            const x = d * stepX;
            const y = d * stepY;
            const z = 130 - (d * d) * 52;

            const rotY = d * -15;
            const rotX = d * 9;
            const rotZ = -13 + d * 2.2;

            const scale = Math.max(0.58, 1.16 - absD * 0.14);
            const opacity = Math.max(0, Math.min(1, 1.15 - Math.pow(absD / 3.5, 2.1)));
            const brightness = Math.max(0.35, 1.04 - absD * 0.18);

            el.style.transform = `
                translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px)
                rotateY(${rotY.toFixed(2)}deg)
                rotateX(${rotX.toFixed(2)}deg)
                rotateZ(${rotZ.toFixed(2)}deg)
                scale(${scale.toFixed(3)})
            `;
            el.style.opacity = opacity.toFixed(3);
            el.style.filter = `brightness(${brightness.toFixed(2)})`;
            el.style.zIndex = Math.round(100 - absD * 10);
            el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
        });
    }

    renderFilmstrip();
    window.addEventListener('resize', renderFilmstrip);

    // ៤. ដំណាក់កាលចូលផ្ទៃខ្មៅ៖ BEYOND THE FRAME នៅខាងលើរួចជាស្រេច ហើយធ្លាក់ចុះស្មើចង្វាក់ Scroll
    gsap.set(intro, { y: "-30vh" });
    gsap.set(introInner, { y: "0vh", opacity: 1, scale: 1 });

    gsap.fromTo(intro,
        { y: "-30vh" },
        {
            y: "-15vh",
            ease: "none",
            scrollTrigger: {
                trigger: "#archive-filmstrip",
                start: "top bottom",
                end: "top top",
                scrub: true
            }
        }
    );

    // ៥. ដំណាក់កាល Pin ពេញអេក្រង់៖ បន្តធ្លាក់មកចំកណ្តាលអេក្រង់ (0vh) ស្មើចលនា Scroll ➔ រលាយចេញ ➔ ខ្សែបូរូបភាព 3D រំកិលកាត់
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#archive-filmstrip",
            start: "top top",
            end: "+=500%",
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    // ធ្លាក់ចុះពីខាងលើមកចំកណ្តាលអេក្រង់ (0% -> 16%) ស្មើចង្វាក់ Scroll
    tl.to(introInner, {
        y: "15vh",
        duration: 0.16,
        ease: "none"
    }, 0)
    .to([vfLeft, vfRight], {
        opacity: 1,
        duration: 0.14,
        ease: "none"
    }, 0)

    // ឈរនៅកណ្តាលមួយភ្លែត (16% -> 22%) រួចរលាយចេញ (22% -> 30%)
    .to(introInner, {
        opacity: 0,
        scale: 0.92,
        duration: 0.08,
        ease: "power2.in"
    }, 0.22)

    // ខ្សែបូរូបភាពកោង 3D រំកិលកាត់ពីលើ-ឆ្វេង ទៅ ក្រោម-ស្តាំ (20% -> 100%)
    .to(state, {
        pos: filmstripProjects.length + 1.5,
        duration: 0.80,
        ease: "none",
        onUpdate: renderFilmstrip
    }, 0.20);
})();