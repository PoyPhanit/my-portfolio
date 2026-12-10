export interface BriefPrefill {
    service?: string;
    referenceProject?: string;
}

const SERVICES = [
    'GRAPHIC DESIGN',
    'VIDEO & COLOR',
    'UI / WEB DEV',
    'BRAND IDENTITY'
];

const TIMELINES = [
    'URGENT (1–2 WEEKS)',
    'STANDARD (1 MONTH)',
    'FLEXIBLE / ONGOING'
];

export class InteractiveContactAndClock {
    private backdrop: HTMLDivElement | null = null;
    private panel: HTMLElement | null = null;
    private selectedService: string = SERVICES[0];
    private selectedTimeline: string = TIMELINES[1];
    private isOpen: boolean = false;
    private readonly recipientEmail: string = 'phanit.nssp2025@gmail.com';

    constructor() {
        this.buildBriefDrawer();
        this.bindTriggers();
        this.startSiemReapClock();
    }

    private buildBriefDrawer(): void {
        document.querySelectorAll('.brief-drawer-backdrop, .brief-drawer-panel').forEach((el) => el.remove());

        const backdrop = document.createElement('div');
        backdrop.className = 'brief-drawer-backdrop';
        backdrop.setAttribute('data-lenis-prevent', '');

        const panel = document.createElement('aside');
        panel.className = 'brief-drawer-panel';
        panel.setAttribute('aria-hidden', 'true');
        panel.setAttribute('data-lenis-prevent', '');

        const serviceChipsHtml = SERVICES.map(
            (srv, idx) =>
                `<button type="button" class="brief-chip ${idx === 0 ? 'is-selected' : ''}" data-service="${srv}">${srv}</button>`
        ).join('');

        const timelineChipsHtml = TIMELINES.map(
            (tl, idx) =>
                `<button type="button" class="brief-chip ${idx === 1 ? 'is-selected' : ''}" data-timeline="${tl}">${tl}</button>`
        ).join('');

        panel.innerHTML = `
            <div class="brief-drawer-header">
                <div class="brief-status-pill">
                    <span class="live-emerald-dot"></span>
                    <span>AVAILABLE FOR WORK — SIEM REAP</span>
                </div>
                <button type="button" class="brief-close-btn" id="brief-close-btn">
                    <span>CLOSE</span>
                    <span>[ESC]</span>
                </button>
            </div>
            <div class="brief-drawer-body" data-lenis-prevent>
                <h2 class="brief-title">LET'S BUILD SOMETHING <span>BOLD.</span></h2>
                <p class="brief-lead">Select your focus area and share a few details. Your brief formats automatically for direct email or Telegram.</p>

                <div class="brief-field-group">
                    <label class="brief-label">01 / WHAT DO YOU NEED?</label>
                    <div class="brief-chips-grid" id="brief-service-chips">${serviceChipsHtml}</div>
                </div>

                <div class="brief-field-group">
                    <label class="brief-label">02 / ESTIMATED TIMELINE</label>
                    <div class="brief-chips-grid" id="brief-timeline-chips">${timelineChipsHtml}</div>
                </div>

                <div class="brief-field-group brief-row-2col">
                    <div>
                        <label class="brief-label" for="brief-name-input">03 / YOUR NAME</label>
                        <input id="brief-name-input" class="brief-input" type="text" placeholder="e.g. Sokha / Studio Team" />
                    </div>
                    <div>
                        <label class="brief-label" for="brief-email-input">04 / YOUR EMAIL</label>
                        <input id="brief-email-input" class="brief-input" type="email" placeholder="you@company.com" />
                    </div>
                </div>

                <div class="brief-field-group">
                    <label class="brief-label" for="brief-notes-input">05 / PROJECT DETAILS</label>
                    <textarea id="brief-notes-input" class="brief-textarea" placeholder="Tell me about your visual goals, deliverables, or creative direction..."></textarea>
                </div>

                <div class="brief-actions">
                    <button type="button" class="brief-submit-btn" id="brief-send-email-btn">SEND VIA EMAIL →</button>
                    <button type="button" class="brief-copy-btn" id="brief-copy-text-btn">COPY BRIEF</button>
                </div>
            </div>
        `;

        document.body.appendChild(backdrop);
        document.body.appendChild(panel);

        this.backdrop = backdrop;
        this.panel = panel;

        panel.addEventListener('wheel', (e: WheelEvent) => e.stopPropagation(), { passive: true });
        panel.addEventListener('touchmove', (e: TouchEvent) => e.stopPropagation(), { passive: true });
        backdrop.addEventListener('wheel', (e: WheelEvent) => {
            e.preventDefault();
            e.stopPropagation();
        }, { passive: false });

        backdrop.addEventListener('click', () => this.close());
        panel.querySelector('#brief-close-btn')?.addEventListener('click', () => this.close());

        // គ្រប់គ្រងការជ្រើសរើស Service Chips
        panel.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((btn) => {
            btn.addEventListener('click', () => {
                panel.querySelectorAll('[data-service]').forEach((b) => b.classList.remove('is-selected'));
                btn.classList.add('is-selected');
                this.selectedService = btn.dataset.service ?? SERVICES[0];
            });
        });

        // គ្រប់គ្រងការជ្រើសរើស Timeline Chips
        panel.querySelectorAll<HTMLButtonElement>('[data-timeline]').forEach((btn) => {
            btn.addEventListener('click', () => {
                panel.querySelectorAll('[data-timeline]').forEach((b) => b.classList.remove('is-selected'));
                btn.classList.add('is-selected');
                this.selectedTimeline = btn.dataset.timeline ?? TIMELINES[1];
            });
        });

        // ប៊ូតុងផ្ញើតាម Email
        panel.querySelector('#brief-send-email-btn')?.addEventListener('click', () => {
            const { subject, body } = this.composeBriefMessage();
            const mailtoUrl = `mailto:${this.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoUrl;
        });

        // ប៊ូតុង Copy Brief សម្រាប់ផ្ញើតាម Telegram / Messenger
        const copyBtn = panel.querySelector<HTMLButtonElement>('#brief-copy-text-btn');
        copyBtn?.addEventListener('click', () => {
            const { subject, body } = this.composeBriefMessage();
            navigator.clipboard?.writeText(`${subject}\n\n${body}`);
            copyBtn.textContent = 'COPIED BRIEF!';
            window.setTimeout(() => {
                copyBtn.textContent = 'COPY BRIEF';
            }, 1500);
        });
    }

    private composeBriefMessage(): { subject: string; body: string } {
        const name = (this.panel?.querySelector<HTMLInputElement>('#brief-name-input')?.value ?? '').trim() || 'Prospective Client';
        const email = (this.panel?.querySelector<HTMLInputElement>('#brief-email-input')?.value ?? '').trim() || 'Not provided';
        const notes = (this.panel?.querySelector<HTMLTextAreaElement>('#brief-notes-input')?.value ?? '').trim() || 'Interested in discussing a new creative collaboration.';

        const subject = `[Project Inquiry] ${this.selectedService} — ${name}`;
        const body = [
            `Hi Poy Phanit,`,
            ``,
            `I would like to collaborate on a project:`,
            `• Service Focus: ${this.selectedService}`,
            `• Timeline: ${this.selectedTimeline}`,
            `• Name: ${name}`,
            `• Contact Email: ${email}`,
            ``,
            `Project Details:`,
            `${notes}`
        ].join('\n');

        return { subject, body };
    }

    private bindTriggers(): void {
        // ចាប់យកតែប៊ូតុង LET'S TALK ប៉ុណ្ណោះ ដោយទុកឲ្យ Link "Contact" Scroll ចុះក្រោមតាមធម្មតា
        document.addEventListener(
            'click',
            (e: MouseEvent) => {
                const target = e.target as HTMLElement | null;
                if (!target) return;

                const clickable = target.closest<HTMLElement>('a, button, [data-open-brief]');
                if (!clickable) return;

                const labelText = clickable.textContent?.trim().toUpperCase() ?? '';

                // ទុកឲ្យ Link "Contact" លើ Navbar ដំណើរការ Scroll ចុះក្រោមទៅ Footer
                if (labelText === 'CONTACT') {
                    return;
                }

                const isLetsTalkBtn =
                    Boolean(clickable.closest('nav, header')) &&
                    labelText.includes("LET'S TALK");

                if (
                    clickable.matches('.nav-cta, .header-cta, .cta-btn, [data-open-brief]') ||
                    isLetsTalkBtn
                ) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.open();
                }
            },
            true
        );

        // ទទួលព្រឹត្តិការណ៍ពីផ្ទាំង Case Study Drawer (START SIMILAR PROJECT)
        window.addEventListener('open-project-brief', (e: Event) => {
            const customEvent = e as CustomEvent<BriefPrefill>;
            this.open(customEvent.detail);
        });

        window.addEventListener('keydown', (e: KeyboardEvent) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }

    public open(prefill?: BriefPrefill): void {
        if (prefill?.service && this.panel) {
            const upper = prefill.service.toUpperCase();
            let matched = SERVICES[0];
            if (upper.includes('VIDEO') || upper.includes('COLOR')) matched = 'VIDEO & COLOR';
            else if (upper.includes('UI') || upper.includes('WEB') || upper.includes('SYSTEM')) matched = 'UI / WEB DEV';
            else if (upper.includes('BRAND') || upper.includes('POSTER')) matched = 'GRAPHIC DESIGN';

            this.selectedService = matched;
            this.panel.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((btn) => {
                btn.classList.toggle('is-selected', btn.dataset.service === matched);
            });
        }

        if (prefill?.referenceProject && this.panel) {
            const notesEl = this.panel.querySelector<HTMLTextAreaElement>('#brief-notes-input');
            if (notesEl && !notesEl.value.trim()) {
                notesEl.value = `Inspired by "${prefill.referenceProject}" — looking for a similar visual direction.`;
            }
        }

        this.isOpen = true;
        this.backdrop?.classList.add('is-open');
        this.panel?.classList.add('is-open');
        this.panel?.setAttribute('aria-hidden', 'false');

        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        const win = window as unknown as { lenis?: { stop?: () => void } };
        win.lenis?.stop?.();
    }

    public close(): void {
        if (!this.isOpen) return;
        this.isOpen = false;
        this.backdrop?.classList.remove('is-open');
        this.panel?.classList.remove('is-open');
        this.panel?.setAttribute('aria-hidden', 'true');

        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        const win = window as unknown as { lenis?: { start?: () => void } };
        win.lenis?.start?.();
    }

    private startSiemReapClock(): void {
        const candidates = Array.from(document.querySelectorAll<HTMLElement>('span, p, div'));
        const clockTarget = candidates.find((el) => {
            if (el.children.length > 0) return false;
            const txt = el.textContent?.trim().toUpperCase() ?? '';
            return txt.includes('LOCAL TIME') && txt.includes('SIEM REAP');
        });

        if (!clockTarget) return;

        const updateClock = (): void => {
            const now = new Date();
            const timeStr = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Phnom_Penh',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            }).format(now);

            clockTarget.innerHTML = `<span class="siem-reap-live-wrap"><span class="live-emerald-dot"></span><span>LOCAL TIME — SIEM REAP • ${timeStr}</span></span>`;
        };

        updateClock();
        window.setInterval(updateClock, 1000);
    }
}