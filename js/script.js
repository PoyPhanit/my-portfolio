gsap.registerPlugin(ScrollTrigger);

// ============================================================
// ០. បញ្ជីស្នាដៃទាំង ៦ (អ្នកអាចប្តូររូបភាព និងអក្សរនៅទីនេះបានយ៉ាងងាយ)
// ============================================================
const portfolioProjects = [
    {
        title: "ANGKOR GOLDEN HOUR",
        category: "PHOTOGRAPHY",
        year: "2026",
        image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=800&auto=format&fit=crop",
        description: "Captured at dawn near Angkor Wat — exploring warm directional light, ancient stone textures, and quiet morning atmosphere."
    },
    {
        title: "BOLD TYPOGRAPHY POSTER",
        category: "GRAPHIC DESIGN",
        year: "2026",
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800&auto=format&fit=crop",
        description: "Experimental editorial poster series combining high-contrast Swiss grid layouts with expressive display typography."
    },
    {
        title: "SHADOWS & SILHOUETTES",
        category: "PHOTOGRAPHY",
        year: "2025",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
        description: "Monochrome street and portrait study focusing on dramatic natural shadows, negative space, and human emotion."
    },
    {
        title: "BRAND VISUAL IDENTITY",
        category: "GRAPHIC DESIGN",
        year: "2025",
        image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=800&auto=format&fit=crop",
        description: "Complete visual identity system, packaging direction, and social media templates crafted for a modern creative studio."
    },
    {
        title: "SIEM REAP NIGHT STREETS",
        category: "PHOTOGRAPHY",
        year: "2025",
        image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
        description: "Color-graded night photography series highlighting neon reflections, local street life, and cinematic framing."
    },
    {
        title: "CULTURAL EVENT KEY VISUAL",
        category: "GRAPHIC DESIGN",
        year: "2024",
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
        description: "Promotional poster, stage backdrop, and digital campaign artwork blending Khmer cultural motifs with modern minimalism."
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
// ២. អក្សរ SELECTED និង WORK ញែកចេញពីគ្នាពេល Scroll
// ============================================================
gsap.to("#word-selected", {
    scrollTrigger: {
        trigger: ".work-section",
        start: "top 75%",
        end: "center center",
        scrub: 1
    },
    x: () => -(window.innerWidth * 0.24),
    ease: "none"
});

gsap.to("#word-work", {
    scrollTrigger: {
        trigger: ".work-section",
        start: "top 75%",
        end: "center center",
        scrub: 1
    },
    x: () => (window.innerWidth * 0.24),
    ease: "none"
});

// ============================================================
// ៣. កងរង្វង់ 3D CAROUSEL (DRAG TO SPIN + CLICK TO OPEN MODAL)
// ============================================================
const ring = document.getElementById('carousel-ring');
const viewport = document.getElementById('carousel-viewport');
const totalCards = portfolioProjects.length;
const angleStep = 360 / totalCards;
let radius = window.innerWidth < 768 ? 220 : 370;

let currentAngle = 0;
let velocity = 0;
let isDragging = false;
let lastX = 0;
let dragMoved = 0;

const cardElements = portfolioProjects.map((project) => {
    const card = document.createElement('div');
    card.className = 'carousel-card';
    card.innerHTML = `<img src="${project.image}" alt="${project.title}">`;

    card.addEventListener('click', () => {
        if (dragMoved < 6) {
            openProjectModal(project);
        }
    });

    ring.appendChild(card);
    return card;
});

viewport.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    dragMoved = 0;
    velocity = 0;
});

window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    dragMoved += Math.abs(dx);
    velocity = dx * 0.35;
    currentAngle += velocity;
    lastX = e.clientX;
});

window.addEventListener('pointerup', () => {
    isDragging = false;
});

window.addEventListener('resize', () => {
    radius = window.innerWidth < 768 ? 220 : 370;
});

function animateCarousel() {
    if (!isDragging) {
        currentAngle += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 0.05) {
            currentAngle -= 0.14;
        }
    }

    ring.style.transform = `rotateY(${currentAngle}deg)`;

    cardElements.forEach((card, i) => {
        const cardAngle = i * angleStep;
        card.style.transform = `rotateY(${cardAngle}deg) translateZ(${radius}px)`;

        const totalRad = ((currentAngle + cardAngle) * Math.PI) / 180;
        const depth = Math.cos(totalRad);
        const opacity = 0.25 + ((depth + 1) / 2) * 0.75;
        card.style.opacity = opacity.toFixed(2);
    });

    requestAnimationFrame(animateCarousel);
}
animateCarousel();

// ============================================================
// ៤. គ្រប់គ្រងផ្ទាំង POPUP MODAL
// ============================================================
const modalBackdrop = document.getElementById('project-modal');
const modalBox = document.getElementById('modal-box');
const modalImg = document.getElementById('modal-img');
const modalMeta = document.getElementById('modal-meta');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalClose = document.getElementById('modal-close');
const modalCta = document.getElementById('modal-cta');

function openProjectModal(project) {
    modalImg.src = project.image;
    modalMeta.textContent = `${project.category} / ${project.year}`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalBackdrop.classList.add('active');
    gsap.fromTo(modalBox,
        { scale: 0.92, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
    );
}

function closeProjectModal() {
    gsap.to(modalBox, {
        scale: 0.94,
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
// ៥. ចលនា SERVICES & មុខងារ FOOTER (COPY EMAIL + LIVE CLOCK)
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

// ប៊ូតុង Copy Email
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

// បង្ហាញម៉ោងផ្ទាល់នៅខេត្តសៀមរាប (UTC+7)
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