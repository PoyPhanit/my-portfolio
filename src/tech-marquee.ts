type TechStage = 'project' | 'tools' | 'next';

interface TechCreditItem {
    id: string;
    name: string;
    role: string;
    stage: TechStage;
    style: 'bold' | 'caps' | 'mono' | 'editorial';
    isGemini?: boolean;
    renderIcon: (maskSuffix: string) => string;
}

const PROJECT_STACK: TechCreditItem[] = [
    {
        id: 'typescript',
        name: 'TypeScript',
        role: '[ LIVE STACK ] TypeScript — Interactive modules, scroll choreography & state control',
        stage: 'project',
        style: 'bold',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-ts-${suffix}">
                        <rect width="24" height="24" rx="3.5" fill="#ffffff"/>
                        <text x="19.6" y="19.2" text-anchor="end" fill="#000000" font-family="system-ui, -apple-system, sans-serif" font-size="10.8" font-weight="900" letter-spacing="-0.5">TS</text>
                    </mask>
                </defs>
                <rect width="24" height="24" rx="3.5" fill="currentColor" mask="url(#tm-ts-${suffix})"/>
            </svg>
        `
    },
    {
        id: 'html5',
        name: 'HTML5',
        role: '[ LIVE STACK ] HTML5 — Semantic portfolio layout & accessible structure',
        stage: 'project',
        style: 'caps',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-html-${suffix}">
                        <rect width="24" height="24" fill="#ffffff"/>
                        <text x="12" y="15.8" text-anchor="middle" fill="#000000" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="900">5</text>
                    </mask>
                </defs>
                <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="currentColor" mask="url(#tm-html-${suffix})"/>
            </svg>
        `
    },
    {
        id: 'css3',
        name: 'CSS3',
        role: '[ LIVE STACK ] CSS3 — Editorial typography, masking, sticky stages & transitions',
        stage: 'project',
        style: 'caps',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-css-${suffix}">
                        <rect width="24" height="24" fill="#ffffff"/>
                        <text x="12" y="15.8" text-anchor="middle" fill="#000000" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="900">3</text>
                    </mask>
                </defs>
                <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="currentColor" mask="url(#tm-css-${suffix})"/>
            </svg>
        `
    },
    {
        id: 'gemini',
        name: 'Gemini',
        role: '[ CO-BUILT ] Gemini — Co-designed UI motion, shaders & TypeScript architecture',
        stage: 'project',
        style: 'editorial',
        isGemini: true,
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1.5C12.35 7.4 16.6 11.65 22.5 12C16.6 12.35 12.35 16.6 12 22.5C11.65 16.6 7.4 12.35 1.5 12C7.4 11.65 11.65 7.4 12 1.5Z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'webgl',
        name: 'WebGL',
        role: '[ LIVE STACK ] WebGL — Real-time 60fps interactive halftone portrait rendering',
        stage: 'project',
        style: 'caps',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.2L20.5 7v10L12 21.8 3.5 17V7L12 2.2zm0 2.3L5.6 8.1 12 11.7l6.4-3.6L12 4.5zm-7 5.3v6l6 3.4v-6L5 9.8zm14 0l-6 3.4v6l6-3.4v-6z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'glsl',
        name: 'GLSL',
        role: '[ LIVE STACK ] GLSL — Custom vertex & fragment shaders (portrait.vert / frag)',
        stage: 'project',
        style: 'mono',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l9.5 9.5L12 21 2.5 11.5 12 2zm0 3.2L5.7 11.5 12 17.8l6.3-6.3L12 5.2zm0 3.3l3 3-3 3-3-3 3-3z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'vite',
        name: 'Vite',
        role: '[ LIVE STACK ] Vite — Fast TypeScript bundling & instant local dev server',
        stage: 'project',
        style: 'bold',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.2 4.4L12.6 20.3c-.26.48-.95.48-1.2 0L2.8 4.4c-.3-.56.17-1.21.8-1.1l8.4 1.5 8.4-1.5c.63-.11 1.1.54.8 1.1zM13.8 6.8L9.6 7.6l-.8 5.2 2.9-.7-.6 3.8 4.1-5.6-2.8.7 1.4-4.2z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'javascript',
        name: 'JavaScript',
        role: '[ LIVE STACK ] JavaScript — Core browser runtime, events & animation frames',
        stage: 'project',
        style: 'bold',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-js-${suffix}">
                        <rect width="24" height="24" rx="3.5" fill="#ffffff"/>
                        <text x="19.6" y="19.2" text-anchor="end" fill="#000000" font-family="system-ui, -apple-system, sans-serif" font-size="10.8" font-weight="900" letter-spacing="-0.5">JS</text>
                    </mask>
                </defs>
                <rect width="24" height="24" rx="3.5" fill="currentColor" mask="url(#tm-js-${suffix})"/>
            </svg>
        `
    },
    {
        id: 'vscode',
        name: 'VS Code',
        role: '[ WORKFLOW ] VS Code — Primary editor for authoring TypeScript, CSS & shaders',
        stage: 'project',
        style: 'editorial',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.5 2.4L3.2 15.6l2.4 1.9L17.5 8.2V2.4z" fill="currentColor" fill-opacity="0.72"/>
                <path d="M17.5 21.6L3.2 8.4l2.4-1.9L17.5 15.8v5.8z" fill="currentColor"/>
                <path d="M17.5 2.4l4 1.9v15.4l-4 1.9V2.4z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'git',
        name: 'Git',
        role: '[ WORKFLOW ] Git — Branching, commit history & iteration checkpoints',
        stage: 'project',
        style: 'mono',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-git-${suffix}">
                        <rect width="24" height="24" fill="#ffffff"/>
                        <line x1="8.2" y1="5.2" x2="12" y2="9" stroke="#000000" stroke-width="1.5"/>
                        <line x1="12" y1="9" x2="12" y2="16.2" stroke="#000000" stroke-width="1.5"/>
                        <line x1="12" y1="9" x2="15.6" y2="12.6" stroke="#000000" stroke-width="1.5"/>
                        <circle cx="12" cy="9" r="1.75" fill="#000000"/>
                        <circle cx="12" cy="16.2" r="1.75" fill="#000000"/>
                        <circle cx="15.6" cy="12.6" r="1.75" fill="#000000"/>
                    </mask>
                </defs>
                <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="2.2" transform="rotate(45 12 12)" fill="currentColor" mask="url(#tm-git-${suffix})"/>
            </svg>
        `
    },
    {
        id: 'github',
        name: 'GitHub',
        role: '[ WORKFLOW ] GitHub — Source repository & version-controlled releases',
        stage: 'project',
        style: 'bold',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.162 6.838 9.488.5.087.687-.213.687-.476 0-.237-.012-1.025-.012-1.862-2.513.462-3.163-.613-3.363-1.175-.112-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.012-.662.787-.013 1.35.725 1.537 1.025.9 1.512 2.338 1.087 2.913.825.087-.65.35-1.088.637-1.338-2.225-.25-4.55-1.112-4.55-4.937 0-1.088.387-1.988 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.025a9.28 9.28 0 012.5-.337c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.338 4.687-4.563 4.937.363.313.675.913.675 1.85 0 1.338-.012 2.413-.012 2.75 0 .263.187.575.687.475A10.014 10.014 0 0022 12c0-5.525-4.475-10-10-10z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'netlify',
        name: 'Netlify',
        role: '[ DEPLOY ] Netlify — Build hosting & deployment target for poyphanit.cyou',
        stage: 'project',
        style: 'editorial',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-nl-${suffix}">
                        <rect width="24" height="24" fill="#ffffff"/>
                        <line x1="2.5" y1="12" x2="21.5" y2="12" stroke="#000000" stroke-width="1.35"/>
                        <line x1="12" y1="2.5" x2="12" y2="21.5" stroke="#000000" stroke-width="1.35"/>
                        <rect x="9.6" y="9.6" width="4.8" height="4.8" rx="0.8" fill="#000000"/>
                    </mask>
                </defs>
                <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="2" transform="rotate(45 12 12)" fill="currentColor" mask="url(#tm-nl-${suffix})"/>
            </svg>
        `
    },
    {
        id: 'figma',
        name: 'Figma',
        role: '[ DESIGN ] Figma — Grid pacing, typography scale & layout exploration',
        stage: 'project',
        style: 'editorial',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.5 2H12v6.667H8.5a3.333 3.333 0 010-6.667z" fill="currentColor"/>
                <path d="M12 2h3.5a3.333 3.333 0 010 6.667H12V2z" fill="currentColor" fill-opacity="0.72"/>
                <path d="M8.5 8.667H12v6.666H8.5a3.333 3.333 0 010-6.666z" fill="currentColor"/>
                <circle cx="15.333" cy="12" r="3.333" fill="currentColor"/>
                <path d="M8.5 15.333H12v3.334a3.333 3.333 0 11-3.5-3.334z" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'photoshop',
        name: 'Photoshop',
        role: '[ ASSETS ] Adobe Photoshop — Portrait prep, contrast masks & visual plates',
        stage: 'project',
        style: 'bold',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-ps-${suffix}">
                        <rect width="24" height="24" rx="3.5" fill="#ffffff"/>
                        <text x="12" y="16.4" text-anchor="middle" fill="#000000" font-family="system-ui, -apple-system, sans-serif" font-size="11.2" font-weight="900" letter-spacing="-0.4">Ps</text>
                    </mask>
                </defs>
                <rect width="24" height="24" rx="3.5" fill="currentColor" mask="url(#tm-ps-${suffix})"/>
            </svg>
        `
    }
];

const TOOLS_STACK: TechCreditItem[] = [
    {
        id: 'python',
        name: 'Python',
        role: '[ TOOLS ] Python — Telegram chatbot with SQLite, streaming, commands & sketch vision',
        stage: 'tools',
        style: 'editorial',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11.9 2C8.4 2 8.6 3.5 8.6 3.5v1.6h3.5v.5H6.9S4.5 5.3 4.5 8.9c0 3.5 2.1 3.4 2.1 3.4h1.3v-1.7s-.1-2.1 2.1-2.1h3.5s2 .03 2-1.9V3.9S15.8 2 11.9 2zm-1.9 1.2a.65.65 0 110 1.3.65.65 0 010-1.3z" fill="currentColor"/>
                <path d="M12.1 22c3.5 0 3.3-1.5 3.3-1.5v-1.6h-3.5v-.5h5.2s2.4.3 2.4-3.3c0-3.5-2.1-3.4-2.1-3.4h-1.3v1.7s.1 2.1-2.1 2.1h-3.5s-2-.03-2 1.9v2.7s-.3 1.9 3.6 1.9zm1.9-1.2a.65.65 0 110-1.3.65.65 0 010 1.3z" fill="currentColor" fill-opacity="0.72"/>
            </svg>
        `
    },
    {
        id: 'csharp',
        name: 'C#',
        role: '[ TOOLS ] C# — Desktop tooling & particle data generators (portraitdata.cs)',
        stage: 'tools',
        style: 'mono',
        renderIcon: (suffix) => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <mask id="tm-cs-${suffix}">
                        <rect width="24" height="24" fill="#ffffff"/>
                        <text x="12" y="15.7" text-anchor="middle" fill="#000000" font-family="system-ui, -apple-system, sans-serif" font-size="9.6" font-weight="900" letter-spacing="-0.4">C#</text>
                    </mask>
                </defs>
                <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" fill="currentColor" mask="url(#tm-cs-${suffix})"/>
            </svg>
        `
    }
];

const UPCOMING_STACK: TechCreditItem[] = [
    {
        id: 'n8n',
        name: 'n8n',
        role: '[ UPCOMING ] n8n — Automated contact brief routing & webhook workflows',
        stage: 'next',
        style: 'mono',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.5 12h4.5c1.5 0 2-3.5 3.8-3.5H17M11 12c1.5 0 2 3.5 3.8 3.5H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="4.5" cy="12" r="2.2" fill="currentColor"/>
                <circle cx="11" cy="12" r="2.2" fill="currentColor"/>
                <circle cx="19" cy="8.5" r="2.2" fill="currentColor"/>
                <circle cx="19" cy="15.5" r="2.2" fill="currentColor"/>
            </svg>
        `
    },
    {
        id: 'elevenlabs',
        name: 'ElevenLabs',
        role: '[ UPCOMING ] ElevenLabs — Voice synthesis layer for the portfolio chatbot',
        stage: 'next',
        style: 'editorial',
        renderIcon: () => `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="7.5" y="4" width="3.2" height="16" rx="0.8" fill="currentColor"/>
                <rect x="13.3" y="4" width="3.2" height="16" rx="0.8" fill="currentColor"/>
            </svg>
        `
    }
];

const DEFAULT_CREDIT_TEXT = 'LIVE STACK, SUPPORTING TOOLS & UPCOMING INTEGRATIONS';

export class TechStackMarquee {
    private bandEl: HTMLElement | null = null;
    private trackEl: HTMLDivElement | null = null;
    private firstGroupEl: HTMLDivElement | null = null;
    private creditEl: HTMLDivElement | null = null;

    private offsetX: number = 0;
    private currentSpeed: number = 38;
    private targetSpeed: number = 38;
    private lastFrameTime: number = performance.now();
    private resetTimerId: number = 0;
    private selectedRole: string | null = null;
    private prefersReducedMotion: boolean;

    constructor() {
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.mountBetweenWriteAndContact();
        if (!this.bandEl) return;

        this.bindInteractions();
        this.animate();
    }

    private mountBetweenWriteAndContact(): void {
        document.querySelectorAll('#tech-stack-marquee').forEach((el) => el.remove());

        const writeSection = document.querySelector<HTMLElement>('#write-something-section');
        const contactSection = document.querySelector<HTMLElement>(
            '#contact, .contact-footer, footer'
        );

        const band = document.createElement('div');
        band.id = 'tech-stack-marquee';
        band.className = 'tech-marquee-band';
        band.setAttribute(
            'aria-label',
            'Technologies, Gemini, supporting tools, and upcoming stack for this portfolio'
        );

        const renderItem = (item: TechCreditItem, cloneIndex: number): string => {
            const stageClass =
                item.stage === 'tools' ? 'is-tools' : item.stage === 'next' ? 'is-next' : '';
            return `
                <button
                    type="button"
                    class="tech-lockup ${item.isGemini ? 'is-gemini' : ''} ${stageClass}"
                    data-style="${item.style}"
                    data-stage="${item.stage}"
                    data-tech-id="${item.id}"
                    data-tech-role="${item.role}"
                >
                    <span class="tech-lockup-icon">${item.renderIcon(`${cloneIndex}`)}</span>
                    <span class="tech-lockup-name">${item.name}</span>
                </button>
            `;
        };

        const buildGroupHtml = (cloneIndex: number): string => {
            const currentHtml = PROJECT_STACK.map((item) => renderItem(item, cloneIndex)).join('');
            const toolsHtml = TOOLS_STACK.map((item) => renderItem(item, cloneIndex)).join('');
            const upcomingHtml = UPCOMING_STACK.map((item) => renderItem(item, cloneIndex)).join('');
            return `
                ${currentHtml}
                <span class="tech-group-divider is-tools" aria-hidden="true">TOOLS</span>
                ${toolsHtml}
                <span class="tech-group-divider is-next" aria-hidden="true">NEXT</span>
                ${upcomingHtml}
                <span class="tech-group-divider" aria-hidden="true">LIVE</span>
            `;
        };

        band.innerHTML = `
            <div class="tech-marquee-viewport">
                <div class="tech-marquee-track" id="tech-marquee-track">
                    <div class="tech-marquee-group" id="tech-marquee-primary">${buildGroupHtml(0)}</div>
                    <div class="tech-marquee-group" aria-hidden="true">${buildGroupHtml(1)}</div>
                </div>
            </div>
            <div class="tech-marquee-credit" id="tech-marquee-credit">${DEFAULT_CREDIT_TEXT}</div>
        `;

        if (writeSection && writeSection.parentElement) {
            writeSection.insertAdjacentElement('afterend', band);
        } else if (contactSection && contactSection.parentElement) {
            contactSection.insertAdjacentElement('beforebegin', band);
        } else {
            return;
        }

        this.bandEl = band;
        this.trackEl = band.querySelector<HTMLDivElement>('#tech-marquee-track');
        this.firstGroupEl = band.querySelector<HTMLDivElement>('#tech-marquee-primary');
        this.creditEl = band.querySelector<HTMLDivElement>('#tech-marquee-credit');
    }

    private bindInteractions(): void {
        if (!this.bandEl) return;

        this.bandEl.addEventListener('mouseenter', () => {
            this.targetSpeed = 9;
        });

        this.bandEl.addEventListener('mouseleave', () => {
            this.targetSpeed = 38;
            if (!this.creditEl) return;
            if (this.selectedRole) {
                this.creditEl.textContent = this.selectedRole;
                this.creditEl.classList.add('is-active');
            } else {
                this.creditEl.textContent = DEFAULT_CREDIT_TEXT;
                this.creditEl.classList.remove('is-active');
            }
        });

        this.bandEl.addEventListener('mouseover', (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const btn = target?.closest<HTMLButtonElement>('.tech-lockup');
            if (!btn || !this.creditEl) return;

            this.creditEl.textContent = btn.dataset.techRole ?? DEFAULT_CREDIT_TEXT;
            this.creditEl.classList.add('is-active');
        });

        this.bandEl.addEventListener('click', (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const btn = target?.closest<HTMLButtonElement>('.tech-lockup');
            if (!btn || !this.bandEl || !this.creditEl) return;

            const selectedId = btn.dataset.techId ?? '';
            const roleText = btn.dataset.techRole ?? DEFAULT_CREDIT_TEXT;
            this.selectedRole = roleText;

            this.bandEl.querySelectorAll('.tech-lockup').forEach((el) => {
                const node = el as HTMLButtonElement;
                node.classList.toggle('is-selected', node.dataset.techId === selectedId);
            });

            this.creditEl.textContent = roleText;
            this.creditEl.classList.add('is-active');

            window.clearTimeout(this.resetTimerId);
            this.resetTimerId = window.setTimeout(() => {
                this.selectedRole = null;
                if (!this.bandEl || !this.creditEl) return;
                this.bandEl.querySelectorAll('.tech-lockup.is-selected').forEach((el) => {
                    el.classList.remove('is-selected');
                });
                this.creditEl.textContent = DEFAULT_CREDIT_TEXT;
                this.creditEl.classList.remove('is-active');
            }, 4000);
        });
    }

    private animate = (): void => {
        requestAnimationFrame(this.animate);
        if (!this.trackEl || !this.firstGroupEl || this.prefersReducedMotion) return;

        const now = performance.now();
        const dt = Math.min(0.05, (now - this.lastFrameTime) * 0.001);
        this.lastFrameTime = now;

        this.currentSpeed += (this.targetSpeed - this.currentSpeed) * 0.08;

        const groupWidth = this.firstGroupEl.offsetWidth;
        if (groupWidth <= 0) return;

        this.offsetX -= this.currentSpeed * dt;
        if (this.offsetX <= -groupWidth) {
            this.offsetX += groupWidth;
        }

        this.trackEl.style.transform = `translate3d(${this.offsetX.toFixed(2)}px, 0, 0)`;
    };
}