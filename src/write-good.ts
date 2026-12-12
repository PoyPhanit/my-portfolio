interface CraftLabel {
    text: string;
    indentPx: number;
    driftFactor: number;
}

const CRAFT_LABELS: CraftLabel[] = [
    { text: 'POSTER', indentPx: 0, driftFactor: -12 },
    { text: 'IDENTITY', indentPx: 14, driftFactor: 10 },
    { text: 'TYPOGRAPHY', indentPx: 32, driftFactor: -14 },
    { text: 'PORTRAIT', indentPx: 18, driftFactor: 12 },
    { text: 'COLOR GRADE', indentPx: 6, driftFactor: -10 },
    { text: 'STORYBOARD', indentPx: 0, driftFactor: 14 },
    { text: 'MOTION', indentPx: 26, driftFactor: -12 },
    { text: 'EDITORIAL', indentPx: 10, driftFactor: 10 },
    { text: 'UI / WEB', indentPx: 36, driftFactor: -14 },
    { text: 'BRANDING', indentPx: 20, driftFactor: 12 },
    { text: 'CAMPAIGN', indentPx: 4, driftFactor: -8 }
];

export class WriteSomethingGoodSection {
    private sectionEl: HTMLElement | null = null;
    private craftNodes: Array<{ el: HTMLSpanElement; driftFactor: number }> = [];
    private isEntered: boolean = false;
    private isGoodPopped: boolean = false;
    private smoothDriftProgress: number = 0;

    constructor() {
        this.mountBeforeContact();
        if (!this.sectionEl) return;

        this.bindStampAction();
        this.animate();
    }

    private mountBeforeContact(): void {
        document.querySelectorAll('#write-something-section').forEach((el) => el.remove());

        const contactSection = document.querySelector<HTMLElement>(
            '#contact, .contact-footer, footer'
        );
        const memoriesSection = document.querySelector<HTMLElement>('#memories-tunnel-section');

        const section = document.createElement('section');
        section.id = 'write-something-section';
        section.className = 'wg-interlude-section';
        section.setAttribute('data-theme', 'dark');
        section.setAttribute('aria-label', "Let's write something good");

        const craftHtml = CRAFT_LABELS.map(
            (item, idx) =>
                `<span class="wg-craft-word" style="--indent: ${item.indentPx}px; --stagger: ${idx * 55}ms;">${item.text}</span>`
        ).join('');

        section.innerHTML = `
            <div class="wg-interlude-sticky">
                <div class="wg-ambient-glow" aria-hidden="true"></div>

                <div class="wg-craft-rail" aria-hidden="true">${craftHtml}</div>

                <div class="wg-center-stage">
                    <div class="wg-top-kicker">
                        <span class="wg-kicker-dot"></span>
                        <span>(08) CONTACT</span>
                    </div>

                    <h2 class="wg-headline">
                        <span class="wg-line-mask">
                            <span class="wg-line-inner" style="--line-delay: 80ms;">LET'S WRITE</span>
                        </span>
                        <span class="wg-line-two-wrap">
                            <span class="wg-line-mask">
                                <span class="wg-line-inner" style="--line-delay: 240ms;">SOMETHING</span>
                            </span>
                            <span class="wg-good-pop" aria-hidden="true">good.</span>
                        </span>
                    </h2>

                    <div class="wg-bottom-caption">( EXPLORE AT YOUR OWN PACE — REPLY WITHIN 48 HOURS )</div>

                    <button type="button" class="wg-stamp-btn" id="wg-stamp-scroll-btn" aria-label="Scroll to contact section">
                        <svg class="wg-stamp-ring" viewBox="0 0 140 140" aria-hidden="true">
                            <defs>
                                <path
                                    id="wg-circle-track"
                                    d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                                />
                            </defs>
                            <text>
                                <textPath href="#wg-circle-track" startOffset="0%" textLength="320">
                                    OPEN FOR COMMISSIONS • WINTER 2026 •
                                </textPath>
                            </text>
                        </svg>
                        <span class="wg-stamp-core" aria-hidden="true">↗</span>
                    </button>
                </div>
            </div>
        `;

        if (contactSection && contactSection.parentElement) {
            contactSection.insertAdjacentElement('beforebegin', section);
        } else if (memoriesSection && memoriesSection.parentElement) {
            memoriesSection.insertAdjacentElement('afterend', section);
        } else {
            return;
        }

        this.sectionEl = section;

        const wordEls = Array.from(section.querySelectorAll<HTMLSpanElement>('.wg-craft-word'));
        this.craftNodes = wordEls.map((el, idx) => ({
            el,
            driftFactor: CRAFT_LABELS[idx]?.driftFactor ?? 0
        }));
    }

    private bindStampAction(): void {
        const stampBtn = this.sectionEl?.querySelector<HTMLButtonElement>('#wg-stamp-scroll-btn');
        if (!stampBtn) return;

        stampBtn.addEventListener('click', () => {
            const contact = document.querySelector<HTMLElement>('#contact, .contact-footer, footer');
            if (!contact) return;

            const win = window as unknown as { lenis?: { scrollTo?: (el: HTMLElement) => void } };
            if (win.lenis?.scrollTo) {
                win.lenis.scrollTo(contact);
            } else {
                contact.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    private animate = (): void => {
        requestAnimationFrame(this.animate);
        if (!this.sectionEl) return;

        const rect = this.sectionEl.getBoundingClientRect();
        const viewH = window.innerHeight;
        if (viewH === 0) return;

        const scrollable = Math.max(1, this.sectionEl.offsetHeight - viewH);
        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));

        // ដំណាក់កាលទី ១៖ បង្ហាញ LET'S WRITE SOMETHING យឺតៗពេលអូសចូលជិតពាក់កណ្ដាលអេក្រង់
        const inViewport = rect.top < viewH * 0.42 && rect.bottom > viewH * 0.15;
        if (inViewport !== this.isEntered) {
            this.isEntered = inViewport;
            this.sectionEl.classList.toggle('is-entered', this.isEntered);
        }

        // ដំណាក់កាលទី ២៖ អក្សរ "good." លោតចេញ លុះត្រាតែអូសចូលជាប់កណ្ដាលពេញ (rect.top <= 0) និងដល់ progress >= 0.38
        if (!this.isGoodPopped && rect.top <= 0 && progress >= 0.38) {
            this.isGoodPopped = true;
            this.sectionEl.classList.add('is-good-popped');
        } else if (this.isGoodPopped && (rect.top > viewH * 0.15 || progress < 0.24)) {
            this.isGoodPopped = false;
            this.sectionEl.classList.remove('is-good-popped');
        }

        // ចលនារំកិលស្រាលៗនៃជួរពាក្យខាងឆ្វេងតាមទីតាំង Scroll ក្នុងផ្ទៃ Sticky
        const targetDrift = (progress - 0.5) * 2;
        this.smoothDriftProgress += (targetDrift - this.smoothDriftProgress) * 0.08;

        if (this.isEntered) {
            for (let i = 0; i < this.craftNodes.length; i++) {
                const node = this.craftNodes[i];
                const driftPx = this.smoothDriftProgress * node.driftFactor;
                node.el.style.setProperty('--drift-x', `${driftPx.toFixed(1)}px`);
            }
        }
    };
}