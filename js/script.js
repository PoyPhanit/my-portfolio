gsap.registerPlugin(ScrollTrigger);

// ============================================================
// ០. បញ្ជីស្នាដៃទាំង ១៨ សន្លឹក (តម្រៀបជា ៣ ជាន់ដូចភពផែនដី)
// ============================================================
const portfolioProjects = [
    // --- ជួរទី ១៖ ជាន់ខាងលើ (៥ សន្លឹក) ---
    {
        title: "ANGKOR GOLDEN HOUR",
        category: "PHOTOGRAPHY",
        year: "2026",
        wide: true,
        image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=800&auto=format&fit=crop",
        description: "Captured at dawn near Angkor Wat — exploring warm directional light, ancient stone textures, and quiet morning atmosphere."
    },
    {
        title: "BOLD TYPOGRAPHY POSTER",
        category: "GRAPHIC DESIGN",
        year: "2026",
        wide: false,
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800&auto=format&fit=crop",
        description: "Experimental editorial poster series combining high-contrast Swiss grid layouts with expressive display typography."
    },
    {
        title: "SHADOWS & SILHOUETTES",
        category: "PHOTOGRAPHY",
        year: "2025",
        wide: false,
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
        description: "Monochrome street and portrait study focusing on dramatic natural shadows, negative space, and human emotion."
    },
    {
        title: "BRAND VISUAL IDENTITY",
        category: "GRAPHIC DESIGN",
        year: "2025",
        wide: true,
        image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=800&auto=format&fit=crop",
        description: "Complete visual identity system, packaging direction, and social media templates crafted for a modern creative studio."
    },
    {
        title: "MINIMALIST ARCHITECTURE",
        category: "PHOTOGRAPHY",
        year: "2025",
        wide: false,
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
        description: "Geometric lines, concrete reflections, and clean urban symmetry captured during golden hour."
    },

    // --- ជួរទី ២៖ ជាន់កណ្តាល (៨ សន្លឹក) ---
    {
        title: "SIEM REAP NIGHT STREETS",
        category: "PHOTOGRAPHY",
        year: "2025",
        wide: false,
        image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
        description: "Color-graded night photography series highlighting neon reflections, local street life, and cinematic framing."
    },
    {
        title: "CULTURAL EVENT KEY VISUAL",
        category: "GRAPHIC DESIGN",
        year: "2024",
        wide: true,
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
        description: "Promotional poster, stage backdrop, and digital campaign artwork blending Khmer cultural motifs with modern minimalism."
    },
    {
        title: "EDITORIAL PORTRAIT STUDY",
        category: "PHOTOGRAPHY",
        year: "2026",
        wide: false,
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop",
        description: "Studio lighting portrait series focused on natural expression, subtle contrast, and film-inspired color tones."
    },
    {
        title: "MODERN PACKAGING SYSTEM",
        category: "GRAPHIC DESIGN",
        year: "2026",
        wide: false,
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800&auto=format&fit=crop",
        description: "Tactile packaging design, custom label typography, and brand collateral created for an artisan coffee roaster."
    },
    {
        title: "ANALOG FILM ARCHIVE",
        category: "PHOTOGRAPHY",
        year: "2025",
        wide: true,
        image: "https://images.unsplash.com/photo-1495745966610-2a67f2297e5e?q=80&w=800&auto=format&fit=crop",
        description: "35mm film grain aesthetic capturing candid everyday moments and warm nostalgia across Cambodia."
    },
    {
        title: "DIGITAL CAMPAIGN VISUALS",
        category: "GRAPHIC DESIGN",
        year: "2025",
        wide: false,
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        description: "Abstract 3D-inspired gradients, bold headline layouts, and social media visual kits."
    },
    {
        title: "MISTY FOREST TRAILS",
        category: "PHOTOGRAPHY",
        year: "2026",
        wide: false,
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
        description: "Atmospheric nature photography exploring morning fog, deep greens, and serene forest pathways."
    },
    {
        title: "MAGAZINE LAYOUT DESIGN",
        category: "GRAPHIC DESIGN",
        year: "2024",
        wide: false,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop",
        description: "Multi-page editorial spread design pairing clean serif typography with striking full-bleed photography."
    },

    // --- ជួរទី ៣៖ ជាន់ខាងក្រោម (៥ សន្លឹក) ---
    {
        title: "ON SLOWNESS & ATTENTION",
        category: "ESSAYS & PHOTOGRAPHY",
        year: "2026",
        wide: true,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop",
        description: "Twelve visual stories on attention, long walks, and the lost art of doing one thing at a time."
    },
    {
        title: "FESTIVAL POSTER SERIES",
        category: "GRAPHIC DESIGN",
        year: "2026",
        wide: false,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop",
        description: "Vibrant typographic posters designed for youth creative gatherings and community art exhibitions."
    },
    {
        title: "GOLDEN DUSK REFLECTIONS",
        category: "PHOTOGRAPHY",
        year: "2025",
        wide: false,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
        description: "Sunset horizon color grading study balancing warm amber highlights against deep twilight blues."
    },
    {
        title: "CREATIVE LOGO COLLECTION",
        category: "GRAPHIC DESIGN",
        year: "2025",
        wide: true,
        image: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?q=80&w=800&auto=format&fit=crop",
        description: "Selected logomarks, monograms, and geometric brand symbols crafted for startups and creators."
    },
    {
        title: "BEHIND THE LENS",
        category: "PHOTOGRAPHY",
        year: "2026",
        wide: false,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=800&auto=format&fit=crop",
        description: "Documentary visual storytelling capturing artisans, creators, and craftspeople at work."
    }
];

// ============================================================
// ១. ចលនាពន្លឺរត់តាម Mouse ក្នុង Hero Section
// ============================================================
const heroArea = document.getElementById('hero-area');
const cursorGlow = document.getElementById('cursor-glow');

heroArea.addEventListener('mousemove', (e) => {
    const rect = heroArea.getBoundingClientRect();
    gsap.to(cursorGlow, {
        left: e.clientX - rect.left,
        top: e.clientY - rect.top,
        duration: 0.35,
        ease: "power2.out"
    });
});

gsap.from(".hero-roles", { y: 20, opacity: 0, duration: 0.8, delay: 0.2 });
gsap.from(".hero-title", { y: 50, opacity: 0, duration: 1, delay: 0.35, ease: "power3.out" });
gsap.from(".hero-script-name", { x: -30, opacity: 0, duration: 1, delay: 0.6, ease: "power3.out" });
gsap.from(".hero-desc", { y: 20, opacity: 0, duration: 0.8, delay: 0.75 });

gsap.from(".about-statement", {
    scrollTrigger: { trigger: ".about-section", start: "top 75%" },
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
});

// ============================================================
// ២. អថេរគ្រប់គ្រងការវិល 3D (Scroll + Drag + Auto-Drift)
// ============================================================
let scrollSpinState = { angle: 0 };
let baseRotY = 0;
let currentRotX = 0;
let velocityY = 0;
let velocityX = 0;
let isDragging = false;
let hoveredIndex = -1;
let lastX = 0;
let lastY = 0;
let dragMoved = 0;

let lastInteractionTime = performance.now();
const IDLE_DELAY_MS = 2600;
let autoDriftSpeed = 0;
let breathFactor = 0;
let idleTime = 0;

function registerUserActivity() {
    lastInteractionTime = performance.now();
}

// ============================================================
// ៣. ចលនា SCROLL ៣ ដំណាក់កាល + វិល ៦ ជុំពេញ (angle: -2160)
//    + គណនាគម្លាត SELECTED WORK កុំឲ្យដាច់ចេញពីអេក្រង់
// ============================================================
const globeWrapper = document.getElementById('globe-wrapper');
const wordSelected = document.getElementById('word-selected');
const wordWork = document.getElementById('word-work');

gsap.set(globeWrapper, { y: "85vh", scale: 0.72, opacity: 0 });
gsap.set([wordSelected, wordWork], { x: 0 });

function getWordShift(side) {
    const vw = document.documentElement.clientWidth;
    const edgePadding = Math.max(24, vw * 0.04); // ទុកគម្លាត 4% ពីគែមឆ្វេង-ស្តាំជានិច្ច
    if (side === 'left') {
        return Math.min(0, -(wordSelected.offsetLeft - edgePadding));
    } else {
        const rightEdge = wordWork.offsetLeft + wordWork.offsetWidth;
        return Math.max(0, (vw - edgePadding) - rightEdge);
    }
}

const workScrollTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: "+=520%",
        pin: true,
        scrub: 0.35,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: () => {
            registerUserActivity();
        }
    }
});

workScrollTl
    // បង្វិលស្វ៊ែរ 3D ចំនួន ៦ ជុំពេញ (-2160 ដឺក្រេ) យ៉ាងលឿនតាមការ Scroll
    .to(scrollSpinState, {
        angle: -2160,
        duration: 1,
        ease: "none"
    }, 0)

    // ដំណាក់កាលទី ១ (0% -> 18%)៖ អក្សរញែកទៅគែមអេក្រង់ដោយមិនឲ្យដាច់ + ស្វ៊ែរ 3D ឡើងមកកណ្តាល
    .to(wordSelected, {
        x: () => getWordShift('left'),
        duration: 0.18,
        ease: "power2.out"
    }, 0)
    .to(wordWork, {
        x: () => getWordShift('right'),
        duration: 0.18,
        ease: "power2.out"
    }, 0)
    .to(globeWrapper, {
        y: "0vh",
        scale: 1,
        opacity: 1,
        duration: 0.18,
        ease: "power2.out"
    }, 0)

    // ដំណាក់កាលទី ២ (18% -> 80%)៖ ឈរនៅកណ្តាល ខណៈពេលកំពុងវិលលឿនតាមការ Scroll
    .to({}, { duration: 0.62 }, 0.18)

    // ដំណាក់កាលទី ៣ (80% -> 100%)៖ ស្វ៊ែរ 3D ហោះឡើងលើផុត + SELECTED WORK មកផ្គុំគ្នាវិញ
    .to(globeWrapper, {
        y: "-95vh",
        scale: 0.72,
        opacity: 0,
        duration: 0.20,
        ease: "power2.in"
    }, 0.80)
    .to(wordSelected, {
        x: 0,
        duration: 0.20,
        ease: "power2.inOut"
    }, 0.80)
    .to(wordWork, {
        x: 0,
        duration: 0.20,
        ease: "power2.inOut"
    }, 0.80);

// ============================================================
// ៤. បង្កើតកាតទាំង ១៨ និងគណនាចលនា 3D GLOBE
// ============================================================
const globe = document.getElementById('carousel-globe');
const viewport = document.getElementById('carousel-viewport');
const modalBackdrop = document.getElementById('project-modal');

const rowConfigs = [
    { lat: -35, count: 5, lonOffset: 22 },
    { lat: 0,   count: 8, lonOffset: 0  },
    { lat: 35,  count: 5, lonOffset: 50 }
];

const cardCoordinates = [];
rowConfigs.forEach(row => {
    const step = 360 / row.count;
    for (let i = 0; i < row.count; i++) {
        cardCoordinates.push({
            lat: row.lat,
            lon: i * step + row.lonOffset
        });
    }
});

let baseRadius = window.innerWidth < 768 ? 205 : 415;

const cardElements = portfolioProjects.map((project, index) => {
    const card = document.createElement('div');
    card.className = project.wide ? 'carousel-card wide-card' : 'carousel-card';
    card.innerHTML = `<img src="${project.image}" alt="${project.title}">`;

    card.addEventListener('pointerenter', () => {
        hoveredIndex = index;
        registerUserActivity();
    });

    card.addEventListener('pointerleave', () => {
        if (hoveredIndex === index) hoveredIndex = -1;
        registerUserActivity();
    });

    card.addEventListener('click', () => {
        if (dragMoved < 6) {
            openProjectModal(project);
        }
    });

    globe.appendChild(card);
    return {
        el: card,
        hoverScale: 1,
        coord: cardCoordinates[index] || { lat: 0, lon: index * 20 }
    };
});

viewport.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    dragMoved = 0;
    velocityY = 0;
    velocityX = 0;
    registerUserActivity();
});

viewport.addEventListener('pointermove', () => {
    registerUserActivity();
});

window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    registerUserActivity();
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    dragMoved += Math.abs(dx) + Math.abs(dy);

    velocityY = dx * 0.52;
    velocityX = -dy * 0.22;

    baseRotY += velocityY;
    currentRotX = Math.max(-26, Math.min(26, currentRotX + velocityX));

    lastX = e.clientX;
    lastY = e.clientY;
});

window.addEventListener('pointerup', () => {
    if (isDragging) {
        isDragging = false;
        registerUserActivity();
    }
});

window.addEventListener('resize', () => {
    baseRadius = window.innerWidth < 768 ? 205 : 415;
});

function animateGlobe() {
    const now = performance.now();
    const isModalOpen = modalBackdrop.classList.contains('active');
    const isIdle = !isDragging && hoveredIndex === -1 && !isModalOpen && (now - lastInteractionTime > IDLE_DELAY_MS);

    const targetAutoSpeed = isIdle ? -0.042 : 0;
    autoDriftSpeed += (targetAutoSpeed - autoDriftSpeed) * 0.03;

    const targetBreath = isIdle ? 1 : 0;
    breathFactor += (targetBreath - breathFactor) * 0.025;

    if (!isDragging) {
        baseRotY += velocityY + autoDriftSpeed;
        currentRotX += velocityX;
        velocityY *= 0.945;
        velocityX *= 0.92;
        currentRotX *= 0.96;
    }

    idleTime += 0.0085 * breathFactor;

    const totalRotY = baseRotY + scrollSpinState.angle;

    globe.style.transform = `rotateX(${currentRotX}deg) rotateY(${totalRotY}deg)`;

    const rotYRad = (totalRotY * Math.PI) / 180;
    const rotXRad = (currentRotX * Math.PI) / 180;

    cardElements.forEach((item, i) => {
        const { lat, lon } = item.coord;

        const floatY = Math.sin(idleTime * 1.1 + i * 0.85) * 3.5 * breathFactor;
        const breathRadius = baseRadius + Math.sin(idleTime * 0.9 + i * 0.65) * 6 * breathFactor;
        const pulseScale = 1 + Math.sin(idleTime * 1.2 + i * 0.9) * 0.02 * breathFactor;

        const targetHoverScale = (hoveredIndex === i && !isDragging) ? 1.07 : 1;
        item.hoverScale += (targetHoverScale - item.hoverScale) * 0.12;
        const finalScale = pulseScale * item.hoverScale;

        item.el.style.transform = `
            rotateY(${lon}deg)
            rotateX(${-lat}deg)
            translate3d(0px, ${floatY.toFixed(2)}px, ${breathRadius.toFixed(1)}px)
            scale(${finalScale.toFixed(3)})
        `;

        const phi = (lon * Math.PI) / 180;
        const theta = (lat * Math.PI) / 180;

        const x0 = Math.cos(theta) * Math.sin(phi);
        const y0 = Math.sin(theta);
        const z0 = Math.cos(theta) * Math.cos(phi);

        const z1 = -x0 * Math.sin(rotYRad) + z0 * Math.cos(rotYRad);
        const worldZ = z1 * Math.cos(rotXRad) + y0 * Math.sin(rotXRad);

        let opacity;
        if (worldZ >= 0) {
            opacity = 0.42 + Math.pow(worldZ, 0.75) * 0.58;
        } else {
            opacity = 0.06 + Math.pow(1 + worldZ, 2.2) * 0.24;
        }

        item.el.style.opacity = opacity.toFixed(2);
        item.el.style.pointerEvents = worldZ > 0.05 ? 'auto' : 'none';
    });

    requestAnimationFrame(animateGlobe);
}
animateGlobe();

// ============================================================
// ៥. គ្រប់គ្រងផ្ទាំង POPUP MODAL
// ============================================================
const modalBox = document.getElementById('modal-box');
const modalImg = document.getElementById('modal-img');
const modalMeta = document.getElementById('modal-meta');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalClose = document.getElementById('modal-close');
const modalCta = document.getElementById('modal-cta');

function openProjectModal(project) {
    registerUserActivity();
    modalImg.src = project.image;
    modalMeta.textContent = `${project.category} / ${project.year}`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalBackdrop.classList.add('active');
    gsap.fromTo(modalBox,
        { scale: 0.94, opacity: 0, y: 16 },
        { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }
    );
    gsap.fromTo(modalImg,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.45, delay: 0.12, ease: "power2.out" }
    );
}

function closeProjectModal() {
    registerUserActivity();
    gsap.to(modalBox, {
        scale: 0.95,
        opacity: 0,
        duration: 0.2,
        onComplete: () => modalBackdrop.classList.remove('active')
    });
}

modalClose.addEventListener('click', closeProjectModal);
modalCta.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
});
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
        closeProjectModal();
    }
});

// ============================================================
// ៦. ចលនា SERVICES & មុខងារ FOOTER (COPY EMAIL + LIVE CLOCK)
// ============================================================
gsap.from(".service-row", {
    scrollTrigger: {
        trigger: ".services-section",
        start: "top 75%"
    },
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.12,
    ease: "power2.out"
});

const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        const emailText = copyBtn.getAttribute('data-email');
        navigator.clipboard.writeText(emailText).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = "COPIED TO CLIPBOARD ✓";
            copyBtn.style.backgroundColor = "#e63926";
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.backgroundColor = "";
            }, 2200);
        });
    });
}

function updateSiemReapClock() {
    const clockEl = document.getElementById('siem-reap-clock');
    if (!clockEl) return;
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Phnom_Penh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
    clockEl.textContent = `${timeString} (GMT+7)`;
}
updateSiemReapClock();
setInterval(updateSiemReapClock, 1000);