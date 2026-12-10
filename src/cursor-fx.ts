export class MagneticCursorAndVelocityFX {
    private dot: HTMLDivElement | null = null;
    private ring: HTMLDivElement | null = null;
    private label: HTMLSpanElement | null = null;
    private progressBar: HTMLDivElement | null = null;

    private mouseX: number = window.innerWidth * 0.5;
    private mouseY: number = window.innerHeight * 0.5;
    private ringX: number = this.mouseX;
    private ringY: number = this.mouseY;

    private lastScrollY: number = window.scrollY;
    private currentSkew: number = 0;
    private skewTargets: HTMLElement[] = [];

    private isTouchDevice: boolean;
    private isActivePill: boolean = false;

    constructor() {
        this.isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
        this.initScrollBar();
        this.collectSkewTargets();

        if (!this.isTouchDevice) {
            this.initCursorDOM();
            this.cleanupLegacyCursors();
            this.bindMagneticElements();
            this.bindContextualZones();
            this.bindPointerEvents();
        }

        this.loop();
    }
    private cleanupLegacyCursors(): void {
        const removeOldCursors = (): void => {
            const candidates = document.querySelectorAll<HTMLElement>(
                '#custom-cursor, .custom-cursor, .cursor-circle, .cursor-follower, .curtains-cursor, .awwwards-cursor, [class*="cursor"]'
            );

            candidates.forEach((el) => {
                if (
                    el === document.body ||
                    el.classList.contains('fx-cursor-dot') ||
                    el.classList.contains('fx-cursor-ring') ||
                    el.classList.contains('fx-cursor-label') ||
                    el.closest('.fx-cursor-ring')
                ) {
                    return;
                }

                const style = window.getComputedStyle(el);
                if (style.position === 'fixed' || style.pointerEvents === 'none') {
                    el.remove();
                }
            });

            Array.from(document.body.children).forEach((child) => {
                const el = child as HTMLElement;
                if (
                    el.classList.contains('fx-cursor-dot') ||
                    el.classList.contains('fx-cursor-ring') ||
                    el.classList.contains('scroll-velocity-bar') ||
                    el.classList.contains('case-drawer-backdrop') ||
                    el.classList.contains('case-drawer-panel') ||
                    el.id === 'halftone-fullscreen-canvas'
                ) {
                    return;
                }

                const style = window.getComputedStyle(el);
                const text = el.textContent?.trim().toUpperCase() ?? '';
                if (
                    style.position === 'fixed' &&
                    style.pointerEvents === 'none' &&
                    (text === 'VIEW' || text === 'DRAG' || text === 'SCROLL' || el.id.toLowerCase().includes('cursor'))
                ) {
                    el.remove();
                }
            });
        };

        removeOldCursors();
        window.addEventListener('load', removeOldCursors);
        window.setTimeout(removeOldCursors, 600);
    }

    private initScrollBar(): void {
        document.querySelector('.scroll-velocity-bar')?.remove();
        const bar = document.createElement('div');
        bar.className = 'scroll-velocity-bar';
        document.body.appendChild(bar);
        this.progressBar = bar;
    }

    private collectSkewTargets(): void {
        const selectors = [
            '.hero-title',
            '.section-title',
            '.footer-big-title',
            '.work-item',
            '.featured-card'
        ];
        const nodes = document.querySelectorAll<HTMLElement>(selectors.join(','));
        this.skewTargets = Array.from(nodes);
    }

    private initCursorDOM(): void {
        document.querySelectorAll('.fx-cursor-dot, .fx-cursor-ring').forEach((el) => el.remove());

        const dot = document.createElement('div');
        dot.className = 'fx-cursor-dot';

        const ring = document.createElement('div');
        ring.className = 'fx-cursor-ring';

        const label = document.createElement('span');
        label.className = 'fx-cursor-label';
        ring.appendChild(label);

        document.body.appendChild(dot);
        document.body.appendChild(ring);
        document.body.classList.add('has-custom-cursor');

        this.dot = dot;
        this.ring = ring;
        this.label = label;
    }

    private setPillState(text: string | null): void {
        if (!this.ring || !this.label || !this.dot) return;

        if (text) {
            this.isActivePill = true;
            this.label.textContent = text;
            this.ring.classList.remove('is-magnetic');
            this.ring.classList.add('is-pill');
            this.dot.classList.add('is-hidden');
        } else {
            this.isActivePill = false;
            this.ring.classList.remove('is-pill');
            this.dot.classList.remove('is-hidden');
        }
    }

    private bindMagneticElements(): void {
        const magneticSelectors = [
            'a',
            'button',
            '.btn-copy-email',
            '.nav-cta',
            '[data-cursor="magnetic"]'
        ];
        const elements = document.querySelectorAll<HTMLElement>(magneticSelectors.join(','));

        elements.forEach((el) => {
            el.addEventListener('mousemove', (e: MouseEvent) => {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width * 0.5;
                const centerY = rect.top + rect.height * 0.5;

                const deltaX = (e.clientX - centerX) * 0.28;
                const deltaY = (e.clientY - centerY) * 0.28;

                el.style.transform = `translate3d(${deltaX.toFixed(1)}px, ${deltaY.toFixed(1)}px, 0)`;

                if (!this.isActivePill && this.ring) {
                    this.ring.classList.add('is-magnetic');
                }
            });

            el.addEventListener('mouseleave', () => {
                el.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
                el.style.transform = 'translate3d(0, 0, 0)';
                window.setTimeout(() => {
                    el.style.transition = '';
                }, 450);

                if (this.ring) {
                    this.ring.classList.remove('is-magnetic');
                }
            });
        });
    }

    private bindContextualZones(): void {
        const workSelector = [
            '.work-item',
            '.orbit-item',
            '.orbit-card',
            '.filmstrip-item',
            '.filmstrip-card',
            '[data-cursor="work"]',
            '#work img',
            '.filmstrip-section img'
        ].join(',');

        const physicsSelector = '#physics-canvas, .physics-container, .services-physics, [data-cursor="drag"]';

        document.addEventListener('mouseover', (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;

            // មិនបង្ហាញពាក្យ VIEW លើផ្នែក (AS FEATURED IN) ឡើយ
            if (target.closest('#featured, .featured-section, .featured-preview')) {
                this.setPillState(null);
                return;
            }

            if (target.closest('#ts-webgl-stage')) {
                this.setPillState('SCATTER');
            } else if (target.closest('#copy-email-btn')) {
                this.setPillState('COPY');
            } else if (target.closest(workSelector)) {
                this.setPillState('VIEW');
            } else if (target.closest(physicsSelector)) {
                this.setPillState('DRAG');
            } else {
                this.setPillState(null);
            }
        });

        const copyBtn = document.getElementById('copy-email-btn');
        copyBtn?.addEventListener('click', () => {
            this.setPillState('COPIED!');
            window.setTimeout(() => {
                if (this.isActivePill) this.setPillState('COPY');
            }, 1400);
        });
    }

    private bindPointerEvents(): void {
        window.addEventListener('mousemove', (e: MouseEvent) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        window.addEventListener('mousedown', () => {
            this.ring?.classList.add('is-pressed');
        });

        window.addEventListener('mouseup', () => {
            this.ring?.classList.remove('is-pressed');
        });

        document.addEventListener('mouseleave', () => {
            if (this.dot) this.dot.style.opacity = '0';
            if (this.ring) this.ring.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            if (this.dot) this.dot.style.opacity = '1';
            if (this.ring) this.ring.style.opacity = '1';
        });
    }

    private loop = (): void => {
        requestAnimationFrame(this.loop);

        // ១. គណនាចលនា Cursor (Spring Interpolation)
        if (!this.isTouchDevice && this.dot && this.ring) {
            this.ringX += (this.mouseX - this.ringX) * 0.16;
            this.ringY += (this.mouseY - this.ringY) * 0.16;

            this.dot.style.transform = `translate3d(${this.mouseX}px, ${this.mouseY}px, 0)`;
            this.ring.style.transform = `translate3d(${this.ringX.toFixed(2)}px, ${this.ringY.toFixed(2)}px, 0)`;
        }

        // ២. គណនាល្បឿន Scroll (Velocity Skew & Top Progress Bar)
        const currentScrollY = window.scrollY;
        const deltaY = currentScrollY - this.lastScrollY;
        this.lastScrollY = currentScrollY;

        const targetSkew = Math.max(-2.6, Math.min(2.6, deltaY * 0.085));
        this.currentSkew += (targetSkew - this.currentSkew) * 0.12;

        if (Math.abs(this.currentSkew) > 0.01) {
            const skewStr = `skewY(${this.currentSkew.toFixed(2)}deg)`;
            for (let i = 0; i < this.skewTargets.length; i++) {
                this.skewTargets[i].style.transform = skewStr;
            }
        } else if (this.currentSkew !== 0) {
            this.currentSkew = 0;
            for (let i = 0; i < this.skewTargets.length; i++) {
                this.skewTargets[i].style.transform = '';
            }
        }

        if (this.progressBar) {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const progress = Math.max(0, Math.min(1, currentScrollY / maxScroll));
            this.progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
        }
        
    };
}
