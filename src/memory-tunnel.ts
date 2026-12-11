export interface MemoryEntry {
    image: string;
    title: string;
    dateLocation: string;
    story: string;
}

/* ============================================================================
   កន្លែងបញ្ចូលរូបភាពអនុស្សាវរីយ៍របស់អ្នក (ប្តូរ Link រូបភាព និងអក្សរនៅទីនេះ)
   ============================================================================ */
const MEMORIES_DATA: MemoryEntry[] = [
    {
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
        title: 'Golden Hour Horizon',
        dateLocation: 'SIEM REAP • 2026',
        story: 'A quiet evening capturing natural light and warm reflections after a long creative session.'
    },
    {
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85',
        title: 'Above the Clouds',
        dateLocation: 'MOUNTAIN EXPEDITION • 2026',
        story: 'Chasing morning mist and stillness on the peak—where nature resets every creative block.'
    },
    {
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85',
        title: 'Unscripted Portrait',
        dateLocation: 'STUDIO ARCHIVE • 2026',
        story: 'Raw emotion in natural daylight without heavy retouching—honest framing that stays.'
    },
    {
        image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=85',
        title: 'Behind the Lens',
        dateLocation: 'FIELD SHOOT • 2026',
        story: 'Every frame starts with patience, observation, and waiting for the exact second light hits.'
    },
    {
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=85',
        title: 'Valley of Stillness',
        dateLocation: 'NATURE JOURNAL • 2026',
        story: 'Wide-angle stillness preserved on film—a reminder to slow down and notice the details.'
    },
    {
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
        title: 'Faces Under Open Sky',
        dateLocation: 'STREET SERIES • 2026',
        story: 'Candid expressions collected from everyday encounters and community journeys.'
    },
    {
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=85',
        title: 'Morning Fog & Pines',
        dateLocation: 'HIGHLAND TRAIL • 2026',
        story: 'Cold air, quiet footsteps, and soft diffused sunlight breaking through the trees.'
    },
    {
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
        title: 'Analog Optics',
        dateLocation: 'WORKSPACE • 2026',
        story: 'Tools of the craft—manual lenses, sketchbooks, and late-night color grading experiments.'
    },
    {
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=85',
        title: 'Open Road Memories',
        dateLocation: 'CAMBODIA • 2026',
        story: 'Moments gathered between Siem Reap and Phnom Penh—building friendships and stories.'
    },
    {
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85',
        title: 'Reflection at Dusk',
        dateLocation: 'WEST BARAY • 2026',
        story: 'Mirror-still water at sunset after walking the evening trail.'
    }
];

interface GallerySlot {
    xPct: number; // ទីតាំងកណ្ដាល X គិតជាភាគរយទទឹងអេក្រង់ (0 -> 1)
    yPct: number; // ទីតាំងកណ្ដាល Y គិតជាភាគរយកម្ពស់អេក្រង់ (0 -> 1)
    wVw: number;  // ទទឹងកាតគិតជា vw
    hVh: number;  // កម្ពស់កាតគិតជា vh
    delay: number; // លំដាប់ផ្ទុះចេញ (0 -> 0.16)
}

/* ប្លង់ស្ថាបត្យកម្ម ១០ ប្រអប់ជុំវិញគែមអេក្រង់៖ ធានាមិនជាន់គ្នា មិនបាំង Navbar និងមិនបាំងអក្សរកណ្ដាល 100% */
const GALLERY_SLOTS: GallerySlot[] = [
    // ជួរខាងលើ (4 សន្លឹក — ទុកចន្លោះកណ្ដាល 42vw -> 58vw ឲ្យ Red Dot Matrix ដំណើរការ)
    { xPct: 0.11, yPct: 0.19, wVw: 14.5, hVh: 16.5, delay: 0.00 },
    { xPct: 0.33, yPct: 0.18, wVw: 12.5, hVh: 16.5, delay: 0.04 },
    { xPct: 0.67, yPct: 0.18, wVw: 12.5, hVh: 16.5, delay: 0.06 },
    { xPct: 0.89, yPct: 0.19, wVw: 14.5, hVh: 16.5, delay: 0.02 },

    // ចំហៀងឆ្វេង-ស្តាំ (2 សន្លឹក — ទុកចន្លោះកណ្ដាល 22vw -> 78vw ឲ្យអក្សរធំឈរយ៉ាងស្រឡះ)
    { xPct: 0.09, yPct: 0.50, wVw: 13.0, hVh: 18.0, delay: 0.08 },
    { xPct: 0.91, yPct: 0.50, wVw: 13.0, hVh: 18.0, delay: 0.10 },

    // ជួរខាងក្រោម (4 សន្លឹក)
    { xPct: 0.11, yPct: 0.81, wVw: 14.5, hVh: 16.5, delay: 0.05 },
    { xPct: 0.35, yPct: 0.82, wVw: 13.0, hVh: 16.5, delay: 0.12 },
    { xPct: 0.65, yPct: 0.82, wVw: 13.0, hVh: 16.5, delay: 0.14 },
    { xPct: 0.89, yPct: 0.81, wVw: 14.5, hVh: 16.5, delay: 0.07 }
];

interface GalleryCardNode {
    el: HTMLDivElement;
    slot: GallerySlot;
    index: number;
}

export class MemoryTunnelGallery {
    private sectionEl: HTMLElement | null = null;
    private stageEl: HTMLDivElement | null = null;
    private centerTextEl: HTMLDivElement | null = null;
    private emitterAnchorEl: HTMLDivElement | null = null;
    private dotCloudEl: HTMLDivElement | null = null;
    private autoCardEl: HTMLDivElement | null = null;
    private autoCardImgEl: HTMLImageElement | null = null;
    private progressBarEl: HTMLDivElement | null = null;
    private countLabelEl: HTMLSpanElement | null = null;

    private cards: GalleryCardNode[] = [];
    private smoothProgress: number = 0;
    private lastRawProgress: number = 0;
    private lastScrollTimestamp: number = performance.now();

    private mouseX: number = 0;
    private mouseY: number = 0;
    private smoothMouseX: number = 0;
    private smoothMouseY: number = 0;

    // ប្រព័ន្ធ Auto-Bloom ពេលឈប់ Scroll
    private autoIndex: number = 0;
    private autoTimerId: number = 0;
    private isAutoCardHovered: boolean = false;

    private lightboxEl: HTMLDivElement | null = null;
    private activeLightboxIdx: number = 0;

    constructor() {
        this.mountSectionAfterQuotes();
        if (!this.sectionEl) return;

        this.buildLightbox();
        this.startAutoEmitterCycle();
        this.bindEvents();
        this.animate();
    }

    private easeOutCubic(t: number): number {
        return 1 - Math.pow(1 - t, 3);
    }

    private easeInOutCubic(t: number): number {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    private mountSectionAfterQuotes(): void {
        document.querySelectorAll('#memories-tunnel-section').forEach((el) => el.remove());

        const sections = Array.from(document.querySelectorAll<HTMLElement>('section'));
        const quoteSection =
            sections.find((sec) => {
                const text = (sec.textContent ?? '').toUpperCase();
                return text.includes('WORDS') && text.includes('QUOTING');
            }) ?? null;

        if (!quoteSection || !quoteSection.parentElement) return;

        const section = document.createElement('section');
        section.id = 'memories-tunnel-section';
        section.className = 'memory-tunnel-section';
        section.setAttribute('data-theme', 'light');

        const dotsHtml = Array.from({ length: 45 })
            .map(() => '<span></span>')
            .join('');

        section.innerHTML = `
            <div class="memory-tunnel-sticky">
                <div class="memory-stage-layer" id="memory-stage-layer"></div>

                <div class="memory-emitter-anchor" id="memory-emitter-anchor">
                    <div class="memory-dot-cloud" id="memory-dot-cloud">${dotsHtml}</div>
                    <div class="memory-auto-card" id="memory-auto-card" title="Click to view memory">
                        <img id="memory-auto-img" src="${MEMORIES_DATA[0].image}" alt="${MEMORIES_DATA[0].title}" />
                    </div>
                </div>

                <div class="memory-center-editorial" id="memory-center-editorial">
                    <h2 class="memory-main-heading">Memories worth <span>keeping.</span></h2>
                    <p class="memory-sub-caption">
                        Moments, portraits, and quiet stories collected along the journey — preserved on frame.
                    </p>
                </div>

                <div class="memory-hud-footer">
                    <span>[ 07 ] PERSONAL ARCHIVE — CLICK ANY FRAME</span>
                    <div class="memory-progress-wrap">
                        <span id="memory-hud-counter">01 / ${String(MEMORIES_DATA.length).padStart(2, '0')}</span>
                        <div class="memory-progress-track">
                            <div class="memory-progress-bar" id="memory-progress-bar"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        quoteSection.insertAdjacentElement('afterend', section);

        this.sectionEl = section;
        this.stageEl = section.querySelector<HTMLDivElement>('#memory-stage-layer');
        this.centerTextEl = section.querySelector<HTMLDivElement>('#memory-center-editorial');
        this.emitterAnchorEl = section.querySelector<HTMLDivElement>('#memory-emitter-anchor');
        this.dotCloudEl = section.querySelector<HTMLDivElement>('#memory-dot-cloud');
        this.autoCardEl = section.querySelector<HTMLDivElement>('#memory-auto-card');
        this.autoCardImgEl = section.querySelector<HTMLImageElement>('#memory-auto-img');
        this.progressBarEl = section.querySelector<HTMLDivElement>('#memory-progress-bar');
        this.countLabelEl = section.querySelector<HTMLSpanElement>('#memory-hud-counter');

        this.populatePerimeterCards();
    }

    private populatePerimeterCards(): void {
        if (!this.stageEl) return;

        GALLERY_SLOTS.forEach((slot, idx) => {
            const memory = MEMORIES_DATA[idx % MEMORIES_DATA.length];

            const card = document.createElement('div');
            card.className = 'memory-photo-card';
            card.style.width = `${slot.wVw}vw`;
            card.style.height = `${slot.hVh}vh`;
            card.style.marginLeft = `${-(slot.wVw * 0.5)}vw`;
            card.style.marginTop = `${-(slot.hVh * 0.5)}vh`;

            card.innerHTML = `
                <img src="${memory.image}" alt="${memory.title}" loading="lazy" />
                <div class="memory-card-tag">
                    <span>${memory.title}</span>
                    <span>↗</span>
                </div>
            `;

            card.addEventListener('click', () => {
                this.openLightbox(idx % MEMORIES_DATA.length);
            });

            this.stageEl?.appendChild(card);
            this.cards.push({ el: card, slot, index: idx });
        });
    }

    /* ប្រព័ន្ធ Auto-Bloom នៅកណ្ដាលខាងលើអក្សរ៖ ពេលឈប់ Scroll គ្រាប់ចុចក្រហមនឹងពង្រីករូបភាពចេញមកដោយស្វ័យប្រវត្តិ */
    private startAutoEmitterCycle(): void {
        if (!this.autoCardEl || !this.dotCloudEl || !this.autoCardImgEl) return;

        this.autoCardEl.addEventListener('mouseenter', () => {
            this.isAutoCardHovered = true;
        });
        this.autoCardEl.addEventListener('mouseleave', () => {
            this.isAutoCardHovered = false;
        });
        this.autoCardEl.addEventListener('click', () => {
            this.openLightbox(this.autoIndex);
        });

        const cycleStep = (): void => {
            const isIdle = performance.now() - this.lastScrollTimestamp > 320;
            const inActiveZone = this.smoothProgress > 0.24 && this.smoothProgress < 0.78;

            if (isIdle && inActiveZone && !this.isAutoCardHovered) {
                const currentMem = MEMORIES_DATA[this.autoIndex];
                if (this.autoCardImgEl) {
                    this.autoCardImgEl.src = currentMem.image;
                    this.autoCardImgEl.alt = currentMem.title;
                }

                // ពង្រីករូបភាពច្បាស់ចេញពីគ្រាប់ចុចក្រហម
                this.dotCloudEl?.classList.add('is-dispersed');
                this.autoCardEl?.classList.add('is-bloomed');

                // បន្ទាប់ពីបង្ហាញរូបបាន 2.4 វិនាទី បង្រួមចូលគ្រាប់ចុចក្រហមវិញ ហើយប្តូរទៅរូបបន្ទាប់
                window.setTimeout(() => {
                    if (this.isAutoCardHovered) return;
                    this.autoCardEl?.classList.remove('is-bloomed');
                    this.dotCloudEl?.classList.remove('is-dispersed');
                    this.autoIndex = (this.autoIndex + 1) % MEMORIES_DATA.length;
                }, 2400);
            }
        };

        this.autoTimerId = window.setInterval(cycleStep, 3400);
    }

    private buildLightbox(): void {
        document.querySelectorAll('.memory-lightbox').forEach((el) => el.remove());

        const lb = document.createElement('div');
        lb.className = 'memory-lightbox';
        lb.innerHTML = `
            <div class="memory-lightbox-card">
                <div class="memory-lightbox-media">
                    <img id="memory-lb-img" src="" alt="" />
                </div>
                <div class="memory-lightbox-info">
                    <div>
                        <div class="memory-lb-meta" id="memory-lb-meta"></div>
                        <h3 class="memory-lb-title" id="memory-lb-title"></h3>
                        <p class="memory-lb-story" id="memory-lb-story"></p>
                    </div>
                    <div class="memory-lb-controls">
                        <div>
                            <button type="button" class="memory-lb-btn" id="memory-lb-prev">← PREV</button>
                            <button type="button" class="memory-lb-btn" id="memory-lb-next">NEXT →</button>
                        </div>
                        <button type="button" class="memory-lb-btn" id="memory-lb-close">CLOSE [ESC]</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(lb);
        this.lightboxEl = lb;

        lb.addEventListener('click', (e: MouseEvent) => {
            if (e.target === lb) this.closeLightbox();
        });

        lb.querySelector('#memory-lb-close')?.addEventListener('click', () => this.closeLightbox());
        lb.querySelector('#memory-lb-prev')?.addEventListener('click', () => {
            this.openLightbox((this.activeLightboxIdx - 1 + MEMORIES_DATA.length) % MEMORIES_DATA.length);
        });
        lb.querySelector('#memory-lb-next')?.addEventListener('click', () => {
            this.openLightbox((this.activeLightboxIdx + 1) % MEMORIES_DATA.length);
        });
    }

    private openLightbox(index: number): void {
        if (!this.lightboxEl) return;
        this.activeLightboxIdx = index;
        const item = MEMORIES_DATA[index];

        const img = this.lightboxEl.querySelector<HTMLImageElement>('#memory-lb-img');
        const meta = this.lightboxEl.querySelector<HTMLDivElement>('#memory-lb-meta');
        const title = this.lightboxEl.querySelector<HTMLHeadingElement>('#memory-lb-title');
        const story = this.lightboxEl.querySelector<HTMLParagraphElement>('#memory-lb-story');

        if (img) {
            img.src = item.image;
            img.alt = item.title;
        }
        if (meta) meta.textContent = `${String(index + 1).padStart(2, '0')} — ${item.dateLocation}`;
        if (title) title.textContent = item.title;
        if (story) story.textContent = item.story;

        this.lightboxEl.classList.add('is-open');
    }

    private closeLightbox(): void {
        this.lightboxEl?.classList.remove('is-open');
    }

    private bindEvents(): void {
        window.addEventListener('mousemove', (e: MouseEvent) => {
            this.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            this.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        window.addEventListener('keydown', (e: KeyboardEvent) => {
            if (!this.lightboxEl?.classList.contains('is-open')) return;
            if (e.key === 'Escape') this.closeLightbox();
            if (e.key === 'ArrowRight') {
                this.openLightbox((this.activeLightboxIdx + 1) % MEMORIES_DATA.length);
            }
            if (e.key === 'ArrowLeft') {
                this.openLightbox((this.activeLightboxIdx - 1 + MEMORIES_DATA.length) % MEMORIES_DATA.length);
            }
        });
    }

    private computeScrollProgress(): number {
        if (!this.sectionEl) return 0;
        const rect = this.sectionEl.getBoundingClientRect();
        const scrollable = this.sectionEl.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return 0;

        const scrolled = -rect.top;
        return Math.max(0, Math.min(1, scrolled / scrollable));
    }

    private animate = (): void => {
        requestAnimationFrame(this.animate);
        if (!this.sectionEl) return;

        const rawProgress = this.computeScrollProgress();
        if (Math.abs(rawProgress - this.lastRawProgress) > 0.0004) {
            this.lastRawProgress = rawProgress;
            this.lastScrollTimestamp = performance.now();
        }

        this.smoothProgress += (rawProgress - this.smoothProgress) * 0.11;
        this.smoothMouseX += (this.mouseX - this.smoothMouseX) * 0.08;
        this.smoothMouseY += (this.mouseY - this.smoothMouseY) * 0.08;

        const viewW = window.innerWidth;
        const viewH = window.innerHeight;
        const centerX = viewW * 0.5;
        const centerY = viewH * 0.5;

        if (this.progressBarEl) {
            this.progressBarEl.style.transform = `scaleX(${this.smoothProgress.toFixed(4)})`;
        }

        if (this.countLabelEl) {
            const activeNum = Math.min(
                MEMORIES_DATA.length,
                Math.max(1, Math.floor(this.smoothProgress * MEMORIES_DATA.length) + 1)
            );
            this.countLabelEl.textContent = `${String(activeNum).padStart(2, '0')} / ${String(MEMORIES_DATA.length).padStart(2, '0')}`;
        }

        /* =========================================================================
           ដំណាក់កាលទី ១ (0.00 -> 0.24): អក្សរ "Memories worth keeping." ធ្លាក់ស្រទន់មកកណ្ដាលមុនគេ
           ========================================================================= */
        const textDropRaw = Math.max(0, Math.min(1, this.smoothProgress / 0.22));
        const textDropEase = this.easeOutCubic(textDropRaw);
        const textExitFade =
            this.smoothProgress > 0.82 ? Math.max(0, 1 - (this.smoothProgress - 0.82) / 0.16) : 1;

        if (this.centerTextEl) {
            const dropOffsetY = (1 - textDropEase) * -72;
            const textOpacity = textDropEase * textExitFade;
            this.centerTextEl.style.opacity = textOpacity.toFixed(3);
            this.centerTextEl.style.transform = `translate3d(calc(-50% + ${(-this.smoothMouseX * 6).toFixed(1)}px), calc(-50% + ${(dropOffsetY - this.smoothMouseY * 6).toFixed(1)}px), 0)`;
        }

        // បង្ហាញ Red Dot Matrix Emitter បន្ទាប់ពីអក្សរធ្លាក់មកដល់កណ្ដាលរួច
        if (this.emitterAnchorEl) {
            const emitterIn = Math.max(0, Math.min(1, (this.smoothProgress - 0.2) / 0.1));
            this.emitterAnchorEl.style.opacity = (emitterIn * textExitFade).toFixed(3);
        }

        /* =========================================================================
           ដំណាក់កាលទី ២ (0.24 -> 0.54): រូបភាព ១០ សន្លឹកផ្ទុះចេញពីកណ្ដាលទៅឈរជុំវិញគែម
           ដំណាក់កាលទី ៣ (0.68 -> 1.00): រូបភាពរំកិលចេញទៅគែមអេក្រង់យ៉ាងរលូនមុនចប់ផ្នែក
           ========================================================================= */
        for (let i = 0; i < this.cards.length; i++) {
            const card = this.cards[i];
            const targetX = card.slot.xPct * viewW;
            const targetY = card.slot.yPct * viewH;

            // ដំណាក់កាលផ្ទុះចេញ (Bloom: 0 -> 1)
            const bloomStart = 0.23 + card.slot.delay;
            const bloomRaw = Math.max(0, Math.min(1, (this.smoothProgress - bloomStart) / 0.24));
            const bloom = this.easeOutCubic(bloomRaw);

            // ដំណាក់កាលហោះចេញពេលអូស Scroll ហួស (Exit: 0 -> 1)
            const exitStart = 0.68 + card.slot.delay * 0.4;
            const exitRaw = Math.max(0, Math.min(1, (this.smoothProgress - exitStart) / 0.28));
            const exit = this.easeInOutCubic(exitRaw);

            // គណនាទីតាំង៖ ចេញពីកណ្ដាល -> ឈប់នៅប្លង់ស្អាត -> រុញចេញទៅគែមក្រៅពេលអូសបន្ត
            const dirX = targetX - centerX;
            const dirY = targetY - centerY;

            const currentX = centerX + dirX * bloom + dirX * 0.55 * exit + this.smoothMouseX * 14 * bloom;
            const currentY = centerY + dirY * bloom + dirY * 0.55 * exit + this.smoothMouseY * 12 * bloom;

            // ទំហំ៖ រីកពី 0.12 -> 1.00 (ច្បាស់ឥតព្រិល) -> 1.24 ពេលចាកចេញ
            const scale = 0.12 + 0.88 * bloom + 0.24 * exit;

            // ភាពច្បាស់៖ លេចចេញស្រទន់ពេលផ្ទុះ ហើយរលាយបាត់មុនប៉ះគែមអេក្រង់
            const opacity = bloom * (1 - exit);

            card.el.style.opacity = opacity.toFixed(3);
            card.el.style.pointerEvents = opacity > 0.55 && exit < 0.35 ? 'auto' : 'none';
            card.el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        }
    };
}