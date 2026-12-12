export interface MemoryEntry {
    image: string;
    title: string;
    dateLocation: string;
    story: string;
}

/* ============================================================================
   កន្លែងបញ្ចូលរូបភាពអនុស្សាវរីយ៍ទាំង ២០ សន្លឹក (01-10: ជុំទី ១ | 11-20: ជុំទី ២)
   ============================================================================ */
const MEMORIES_DATA: MemoryEntry[] = [
    // --- ជុំទី ១ (១០ សន្លឹកដំបូង) ---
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
    },

    // --- ជុំទី ២ (១០ សន្លឹកបន្ថែម លេចចេញពេលជុំទី ១ ជិតបាត់) ---
    {
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
        title: 'Chasing Horizons',
        dateLocation: 'ROAD TRIP • 2026',
        story: 'Looking forward to the next chapter while keeping every lesson from the journey.'
    },
    {
        image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=85',
        title: 'Warm Sunlight Study',
        dateLocation: 'ANGKOR DISTRICT • 2026',
        story: 'Testing warm highlights and deep shadows during late afternoon golden light.'
    },
    {
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
        title: 'Ridge Above Mist',
        dateLocation: 'SUMMIT WALK • 2026',
        story: 'Crisp mountain air and silent peaks captured before sunrise.'
    },
    {
        image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85',
        title: 'Ocean Rhythm',
        dateLocation: 'COASTAL ARCHIVE • 2026',
        story: 'Soft waves and minimal horizons—studying motion and calm textures.'
    },
    {
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85',
        title: 'Candid Laughter',
        dateLocation: 'COMMUNITY DAY • 2026',
        story: 'Genuine smiles and unscripted energy shared with teammates and friends.'
    },
    {
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=85',
        title: 'Emerald Valley',
        dateLocation: 'COUNTRYSIDE • 2026',
        story: 'Rain-washed hills glowing under dramatic late-day cloud breaks.'
    },
    {
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85',
        title: 'Graphite & Sketchbook',
        dateLocation: 'NIGHT STUDIO • 2026',
        story: 'Hand-drawn studies and visual composition notes before moving to digital.'
    },
    {
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85',
        title: 'Sunbeams in Forest',
        dateLocation: 'WOODLAND TRAIL • 2026',
        story: 'Light rays cutting through ancient canopy—nature’s own cinema lighting.'
    },
    {
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
        title: 'Quiet Determination',
        dateLocation: 'PORTRAIT SERIES • 2026',
        story: 'Character study focusing on eyes, shadow falloff, and honest presence.'
    },
    {
        image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85',
        title: 'Still Waters',
        dateLocation: 'FINAL FRAME • 2026',
        story: 'Ending the reel with calm reflections and gratitude for every step.'
    }
];

interface GallerySlot {
    xPct: number;
    yPct: number;
    wVw: number;
    hVh: number;
    delay: number;
}

/* ប្លង់ជុំទី ១ (១០ សន្លឹក) — ទុកចន្លោះកណ្ដាល និងរបារខាងក្រោមយ៉ាងស្រឡះ */
const WAVE_ONE_SLOTS: GallerySlot[] = [
    { xPct: 0.11, yPct: 0.19, wVw: 14.0, hVh: 15.5, delay: 0.00 },
    { xPct: 0.32, yPct: 0.18, wVw: 12.2, hVh: 15.5, delay: 0.025 },
    { xPct: 0.68, yPct: 0.18, wVw: 12.2, hVh: 15.5, delay: 0.035 },
    { xPct: 0.89, yPct: 0.19, wVw: 14.0, hVh: 15.5, delay: 0.015 },

    { xPct: 0.09, yPct: 0.49, wVw: 12.5, hVh: 17.5, delay: 0.045 },
    { xPct: 0.91, yPct: 0.49, wVw: 12.5, hVh: 17.5, delay: 0.055 },

    { xPct: 0.11, yPct: 0.78, wVw: 14.0, hVh: 15.5, delay: 0.03 },
    { xPct: 0.34, yPct: 0.79, wVw: 12.5, hVh: 15.5, delay: 0.065 },
    { xPct: 0.66, yPct: 0.79, wVw: 12.5, hVh: 15.5, delay: 0.075 },
    { xPct: 0.89, yPct: 0.78, wVw: 14.0, hVh: 15.5, delay: 0.04 }
];

/* ប្លង់ជុំទី ២ (១០ សន្លឹក) — ប្តូរមុំបន្តិចឲ្យប្លែកភ្នែក ពេលរូបជុំទី ១ ជិតបាត់ */
const WAVE_TWO_SLOTS: GallerySlot[] = [
    { xPct: 0.13, yPct: 0.20, wVw: 13.5, hVh: 15.5, delay: 0.01 },
    { xPct: 0.33, yPct: 0.17, wVw: 12.5, hVh: 15.0, delay: 0.03 },
    { xPct: 0.67, yPct: 0.17, wVw: 12.5, hVh: 15.0, delay: 0.02 },
    { xPct: 0.87, yPct: 0.20, wVw: 13.5, hVh: 15.5, delay: 0.04 },

    { xPct: 0.095, yPct: 0.50, wVw: 12.8, hVh: 17.5, delay: 0.05 },
    { xPct: 0.905, yPct: 0.50, wVw: 12.8, hVh: 17.5, delay: 0.06 },

    { xPct: 0.12, yPct: 0.79, wVw: 13.5, hVh: 15.5, delay: 0.035 },
    { xPct: 0.35, yPct: 0.78, wVw: 12.5, hVh: 15.5, delay: 0.07 },
    { xPct: 0.65, yPct: 0.78, wVw: 12.5, hVh: 15.5, delay: 0.055 },
    { xPct: 0.88, yPct: 0.79, wVw: 13.5, hVh: 15.5, delay: 0.025 }
];

interface GalleryCardNode {
    el: HTMLDivElement;
    slot: GallerySlot;
    wave: 1 | 2;
    memoryIndex: number;
    hovered: boolean;
    // ប៉ារ៉ាម៉ែត្រសម្រាប់ចលនាអណ្តែតលើអាកាសពេលនៅស្ងៀម
    phaseX: number;
    phaseY: number;
    freqX: number;
    freqY: number;
    ampX: number;
    ampY: number;
    rotAmp: number;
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
    private waveLabelEl: HTMLSpanElement | null = null;

    private cards: GalleryCardNode[] = [];
    private smoothProgress: number = 0;
    private lastRawProgress: number = 0;
    private lastScrollTimestamp: number = performance.now();
    private idleFloatStrength: number = 1;
    private clockStart: number = performance.now();

    private mouseX: number = 0;
    private mouseY: number = 0;
    private smoothMouseX: number = 0;
    private smoothMouseY: number = 0;

    private autoIndex: number = 0;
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
                    <span id="memory-wave-label">[ 07 ] PERSONAL ARCHIVE — SET 01 / 02</span>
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
        this.waveLabelEl = section.querySelector<HTMLSpanElement>('#memory-wave-label');

        this.populateAllTwentyCards();
    }

    private createCardNode(slot: GallerySlot, wave: 1 | 2, memoryIndex: number, seed: number): void {
        if (!this.stageEl) return;
        const memory = MEMORIES_DATA[memoryIndex % MEMORIES_DATA.length];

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

        const node: GalleryCardNode = {
            el: card,
            slot,
            wave,
            memoryIndex,
            hovered: false,
            phaseX: seed * 1.37,
            phaseY: seed * 2.19 + 0.8,
            freqX: 0.72 + (seed % 5) * 0.11,
            freqY: 0.64 + (seed % 4) * 0.13,
            ampX: 7 + (seed % 4) * 1.6,
            ampY: 9 + (seed % 3) * 2.2,
            rotAmp: 1.15 + (seed % 3) * 0.35
        };

        card.addEventListener('mouseenter', () => {
            node.hovered = true;
        });

        card.addEventListener('mouseleave', () => {
            node.hovered = false;
        });

        card.addEventListener('click', () => {
            this.openLightbox(memoryIndex);
        });

        this.stageEl.appendChild(card);
        this.cards.push(node);
    }

    private populateAllTwentyCards(): void {
        // បង្កើតជុំទី ១ (១០ សន្លឹក: index 0 -> 9)
        WAVE_ONE_SLOTS.forEach((slot, idx) => {
            this.createCardNode(slot, 1, idx, idx + 1);
        });

        // បង្កើតជុំទី ២ (១០ សន្លឹក: index 10 -> 19)
        WAVE_TWO_SLOTS.forEach((slot, idx) => {
            this.createCardNode(slot, 2, idx + 10, idx + 14);
        });
    }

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
            const isIdle = performance.now() - this.lastScrollTimestamp > 300;
            const inActiveZone = this.smoothProgress > 0.18 && this.smoothProgress < 0.86;

            if (isIdle && inActiveZone && !this.isAutoCardHovered) {
                const currentMem = MEMORIES_DATA[this.autoIndex];
                if (this.autoCardImgEl) {
                    this.autoCardImgEl.src = currentMem.image;
                    this.autoCardImgEl.alt = currentMem.title;
                }

                this.dotCloudEl?.classList.add('is-dispersed');
                this.autoCardEl?.classList.add('is-bloomed');

                window.setTimeout(() => {
                    if (this.isAutoCardHovered) return;
                    this.autoCardEl?.classList.remove('is-bloomed');
                    this.dotCloudEl?.classList.remove('is-dispersed');
                    this.autoIndex = (this.autoIndex + 1) % MEMORIES_DATA.length;
                }, 2400);
            }
        };

        window.setInterval(cycleStep, 3400);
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

        const now = performance.now();
        const t = (now - this.clockStart) * 0.001;

        const rawProgress = this.computeScrollProgress();
        if (Math.abs(rawProgress - this.lastRawProgress) > 0.00035) {
            this.lastRawProgress = rawProgress;
            this.lastScrollTimestamp = now;
        }

        // វាស់ស្ទង់ថាតើអ្នកប្រើប្រាស់កំពុងនៅស្ងៀម (Idle) ឬកំពុងអូស Scroll
        const isIdle = now - this.lastScrollTimestamp > 180;
        const targetFloatStrength = isIdle ? 1.0 : 0.22;
        this.idleFloatStrength += (targetFloatStrength - this.idleFloatStrength) * 0.05;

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

        if (this.waveLabelEl) {
            const currentSet = this.smoothProgress >= 0.48 ? 'SET 02 / 02' : 'SET 01 / 02';
            this.waveLabelEl.textContent = `[ 07 ] PERSONAL ARCHIVE — ${currentSet}`;
        }

        // ដំណាក់កាលទី ១៖ អក្សរ "Memories worth keeping." ធ្លាក់ស្រទន់មកកណ្ដាលមុនគេ
        const textDropRaw = Math.max(0, Math.min(1, this.smoothProgress / 0.14));
        const textDropEase = this.easeOutCubic(textDropRaw);
        const textExitFade =
            this.smoothProgress > 0.88 ? Math.max(0, 1 - (this.smoothProgress - 0.88) / 0.11) : 1;

        if (this.centerTextEl) {
            const dropOffsetY = (1 - textDropEase) * -72;
            const textOpacity = textDropEase * textExitFade;
            this.centerTextEl.style.opacity = textOpacity.toFixed(3);
            this.centerTextEl.style.transform = `translate3d(calc(-50% + ${(-this.smoothMouseX * 6).toFixed(1)}px), calc(-50% + ${(dropOffsetY - this.smoothMouseY * 6).toFixed(1)}px), 0)`;
        }

        if (this.emitterAnchorEl) {
            const emitterIn = Math.max(0, Math.min(1, (this.smoothProgress - 0.13) / 0.08));
            this.emitterAnchorEl.style.opacity = (emitterIn * textExitFade).toFixed(3);
        }

        // គណនាចលនាសម្រាប់រូបភាពទាំង ២០ សន្លឹក (ជុំទី ១ និង ជុំទី ២)
        for (let i = 0; i < this.cards.length; i++) {
            const card = this.cards[i];
            const targetX = card.slot.xPct * viewW;
            const targetY = card.slot.yPct * viewH;

            let bloom = 0;
            let exit = 0;

            if (card.wave === 1) {
                // ជុំទី ១ (១០ សន្លឹក): ផ្ទុះចេញ 0.15 -> 0.30 | រំកិលចេញជិតបាត់ 0.43 -> 0.58
                const bStart = 0.15 + card.slot.delay;
                const bRaw = Math.max(0, Math.min(1, (this.smoothProgress - bStart) / 0.15));
                bloom = this.easeOutCubic(bRaw);

                const eStart = 0.43 + card.slot.delay * 0.45;
                const eRaw = Math.max(0, Math.min(1, (this.smoothProgress - eStart) / 0.15));
                exit = this.easeInOutCubic(eRaw);
            } else {
                // ជុំទី ២ (១០ សន្លឹក): ផុសឡើងភ្លាមពេលជុំទី ១ ជិតបាត់ (0.47 -> 0.62) | រំកិលចេញ 0.77 -> 0.93
                const bStart = 0.47 + card.slot.delay;
                const bRaw = Math.max(0, Math.min(1, (this.smoothProgress - bStart) / 0.15));
                bloom = this.easeOutCubic(bRaw);

                const eStart = 0.77 + card.slot.delay * 0.45;
                const eRaw = Math.max(0, Math.min(1, (this.smoothProgress - eStart) / 0.16));
                exit = this.easeInOutCubic(eRaw);
            }

            const dirX = targetX - centerX;
            const dirY = targetY - centerY;

            // ចលនាអណ្តែតលើអាកាសតិចៗ (Zero-Gravity Drift) ពេលអ្នកប្រើប្រាស់នៅស្ងៀម
            const hoverDamp = card.hovered ? 0.15 : 1.0;
            const floatWeight = this.idleFloatStrength * bloom * (1 - exit) * hoverDamp;
            const floatX = Math.sin(t * card.freqX + card.phaseX) * card.ampX * floatWeight;
            const floatY = Math.cos(t * card.freqY + card.phaseY) * card.ampY * floatWeight;
            const floatRot = Math.sin(t * 0.72 + card.phaseX) * card.rotAmp * floatWeight;

            const currentX =
                centerX + dirX * bloom + dirX * 0.56 * exit + this.smoothMouseX * 13 * bloom + floatX;
            const currentY =
                centerY + dirY * bloom + dirY * 0.56 * exit + this.smoothMouseY * 11 * bloom + floatY;

            const scale = 0.12 + 0.88 * bloom + 0.24 * exit;
            const opacity = bloom * (1 - exit);

            card.el.style.opacity = opacity.toFixed(3);
            card.el.style.pointerEvents = opacity > 0.55 && exit < 0.35 ? 'auto' : 'none';
            card.el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${floatRot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        }
    };
}