import { CASE_STUDIES } from './case-studies';
import { GlassyCaseStudyDrawer } from './case-drawer';
import { InteractiveContactAndClock } from './contact-brief';

export interface CommandPaletteDeps {
    caseDrawer: GlassyCaseStudyDrawer;
    contactBrief: InteractiveContactAndClock;
}

interface CommandAction {
    id: string;
    group: 'NAVIGATION' | 'CASE STUDIES' | 'QUICK ACTIONS';
    tag: string;
    title: string;
    hint: string;
    keywords: string;
    run: () => void;
}

export class CommandPaletteAndKineticFX {
    private deps: CommandPaletteDeps;
    private backdrop: HTMLDivElement | null = null;
    private inputEl: HTMLInputElement | null = null;
    private listEl: HTMLDivElement | null = null;

    private actions: CommandAction[] = [];
    private filteredActions: CommandAction[] = [];
    private activeIndex: number = 0;
    private isOpen: boolean = false;

    constructor(deps: CommandPaletteDeps) {
        this.deps = deps;
        this.registerActions();
        this.buildPaletteDOM();
        this.bindShortcuts();
        this.initKineticTextScramble();
    }

    private registerActions(): void {
        const scrollToSection = (selector: string): void => {
            const target = document.querySelector<HTMLElement>(selector);
            target?.scrollIntoView({ behavior: 'smooth' });
        };

        const navActions: CommandAction[] = [
            {
                id: 'nav-about',
                group: 'NAVIGATION',
                tag: '01',
                title: 'About — Bio & Creative Focus',
                hint: 'JUMP',
                keywords: 'about bio siem reap profile',
                run: () => scrollToSection('#about, .about-section')
            },
            {
                id: 'nav-work',
                group: 'NAVIGATION',
                tag: '02',
                title: 'Selected Work — Visual Showcase',
                hint: 'JUMP',
                keywords: 'work portfolio projects gallery',
                run: () => scrollToSection('#work, .work-section')
            },
            {
                id: 'nav-services',
                group: 'NAVIGATION',
                tag: '03',
                title: 'Services — Interactive Physics Sandbox',
                hint: 'JUMP',
                keywords: 'services skills physics matter',
                run: () => scrollToSection('#services, .services-section')
            },
            {
                id: 'nav-contact',
                group: 'NAVIGATION',
                tag: '04',
                title: 'Contact & Interactive Halftone Portrait',
                hint: 'JUMP',
                keywords: 'contact footer portrait halftone email',
                run: () => scrollToSection('#contact, .contact-footer')
            }
        ];

        const studyActions: CommandAction[] = CASE_STUDIES.map((study, idx) => ({
            id: `study-${study.id}`,
            group: 'CASE STUDIES',
            tag: `0${idx + 1}`,
            title: study.title,
            hint: 'OPEN CASE',
            keywords: `${study.title} ${study.category} ${study.tools.join(' ')}`,
            run: () => this.deps.caseDrawer.open(idx)
        }));

        const quickActions: CommandAction[] = [
            {
                id: 'act-brief',
                group: 'QUICK ACTIONS',
                tag: 'BRIEF',
                title: "Start a Project Brief (Let's Talk)",
                hint: 'DRAWER',
                keywords: 'hire project brief talk message inquiry',
                run: () => this.deps.contactBrief.open()
            },
            {
                id: 'act-scatter',
                group: 'QUICK ACTIONS',
                tag: '3D FX',
                title: 'Scatter & Reassemble Halftone Portrait',
                hint: 'TRIGGER',
                keywords: 'scatter halftone portrait 3d webgl particles',
                run: () => {
                    const stage = document.getElementById('ts-webgl-stage');
                    stage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    window.setTimeout(() => stage?.click(), 450);
                }
            },
            {
                id: 'act-copy-email',
                group: 'QUICK ACTIONS',
                tag: 'EMAIL',
                title: 'Copy Direct Email (phanit.nssp2025@gmail.com)',
                hint: 'COPY',
                keywords: 'copy email gmail address contact',
                run: () => {
                    navigator.clipboard?.writeText('phanit.nssp2025@gmail.com');
                }
            }
        ];

        this.actions = [...quickActions, ...studyActions, ...navActions];
        this.filteredActions = [...this.actions];
    }

    private buildPaletteDOM(): void {
        document.querySelectorAll('.cmd-backdrop').forEach((el) => el.remove());

        const backdrop = document.createElement('div');
        backdrop.className = 'cmd-backdrop';
        backdrop.setAttribute('data-lenis-prevent', '');
        backdrop.innerHTML = `
            <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Command Palette">
                <div class="cmd-search-bar">
                    <span class="cmd-search-icon">&gt;_</span>
                    <input
                        type="text"
                        class="cmd-search-input"
                        id="cmd-search-input"
                        placeholder="Type a command, project, or section..."
                        autocomplete="off"
                    />
                    <span class="cmd-esc-badge">ESC</span>
                </div>
                <div class="cmd-results-list" id="cmd-results-list" data-lenis-prevent></div>
                <div class="cmd-footer-bar">
                    <span>↑↓ NAVIGATE • ENTER SELECT</span>
                    <span>POY PHANIT OS</span>
                </div>
            </div>
        `;

        document.body.appendChild(backdrop);

        this.backdrop = backdrop;
        this.inputEl = backdrop.querySelector<HTMLInputElement>('#cmd-search-input');
        this.listEl = backdrop.querySelector<HTMLDivElement>('#cmd-results-list');

        backdrop.addEventListener('click', (e: MouseEvent) => {
            if (e.target === backdrop) this.close();
        });

        backdrop.addEventListener('wheel', (e: WheelEvent) => e.stopPropagation(), { passive: true });

        this.inputEl?.addEventListener('input', () => {
            const q = (this.inputEl?.value ?? '').trim().toLowerCase();
            this.filteredActions = q
                ? this.actions.filter(
                      (item) =>
                          item.title.toLowerCase().includes(q) ||
                          item.keywords.toLowerCase().includes(q) ||
                          item.group.toLowerCase().includes(q)
                  )
                : [...this.actions];
            this.activeIndex = 0;
            this.renderList();
        });

        this.inputEl?.addEventListener('keydown', (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.filteredActions.length > 0) {
                    this.activeIndex = (this.activeIndex + 1) % this.filteredActions.length;
                    this.renderList();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (this.filteredActions.length > 0) {
                    this.activeIndex =
                        (this.activeIndex - 1 + this.filteredActions.length) % this.filteredActions.length;
                    this.renderList();
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const chosen = this.filteredActions[this.activeIndex];
                if (chosen) {
                    this.close();
                    chosen.run();
                }
            }
        });

        this.renderList();
    }

    private renderList(): void {
        if (!this.listEl) return;

        if (this.filteredActions.length === 0) {
            this.listEl.innerHTML = `<div class="cmd-empty-state">NO MATCHING COMMANDS FOUND</div>`;
            return;
        }

        let lastGroup = '';
        const htmlParts: string[] = [];

        this.filteredActions.forEach((item, idx) => {
            if (item.group !== lastGroup) {
                lastGroup = item.group;
                htmlParts.push(`<div class="cmd-group-label">${item.group}</div>`);
            }

            const activeCls = idx === this.activeIndex ? 'is-active' : '';
            htmlParts.push(`
                <button type="button" class="cmd-item ${activeCls}" data-cmd-idx="${idx}">
                    <span class="cmd-item-left">
                        <span class="cmd-item-tag">${item.tag}</span>
                        <span class="cmd-item-title">${item.title}</span>
                    </span>
                    <span class="cmd-item-hint">${item.hint}</span>
                </button>
            `);
        });

        this.listEl.innerHTML = htmlParts.join('');

        this.listEl.querySelectorAll<HTMLButtonElement>('.cmd-item').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.cmdIdx ?? 0);
                const chosen = this.filteredActions[idx];
                if (chosen) {
                    this.close();
                    chosen.run();
                }
            });
        });

        const activeEl = this.listEl.querySelector<HTMLElement>('.cmd-item.is-active');
        activeEl?.scrollIntoView({ block: 'nearest' });
    }

    private bindShortcuts(): void {
        window.addEventListener('keydown', (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (this.isOpen) {
                    this.close();
                } else {
                    this.open();
                }
            } else if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }

    public open(): void {
        this.isOpen = true;
        this.filteredActions = [...this.actions];
        this.activeIndex = 0;

        if (this.inputEl) {
            this.inputEl.value = '';
        }
        this.renderList();

        this.backdrop?.classList.add('is-open');
        const win = window as unknown as { lenis?: { stop?: () => void } };
        win.lenis?.stop?.();

        window.setTimeout(() => {
            this.inputEl?.focus();
        }, 40);
    }

    public close(): void {
        if (!this.isOpen) return;
        this.isOpen = false;
        this.backdrop?.classList.remove('is-open');

        const win = window as unknown as { lenis?: { start?: () => void } };
        win.lenis?.start?.();
    }

    private initKineticTextScramble(): void {
        const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';
        const targets = document.querySelectorAll<HTMLElement>(
            'nav a, header a, footer a, .social-links a'
        );

        targets.forEach((el) => {
            // អនុវត្តចំពោះ Link ដែលមានតែអក្សរសុទ្ធ ដើម្បីកុំឲ្យប៉ះពាល់ Icon ខាងក្នុង
            if (el.children.length > 0) return;
            const originalText = el.textContent?.trim() ?? '';
            if (originalText.length < 3 || originalText.length > 24) return;

            let frameId = 0;

            el.addEventListener('mouseenter', () => {
                window.cancelAnimationFrame(frameId);
                let iteration = 0;
                const totalSteps = originalText.length;

                const step = (): void => {
                    el.textContent = originalText
                        .split('')
                        .map((char, idx) => {
                            if (char === ' ') return ' ';
                            if (idx < iteration) return originalText[idx];
                            return glyphs[Math.floor(Math.random() * glyphs.length)];
                        })
                        .join('');

                    iteration += 0.45;
                    if (iteration <= totalSteps) {
                        frameId = window.requestAnimationFrame(step);
                    } else {
                        el.textContent = originalText;
                    }
                };

                frameId = window.requestAnimationFrame(step);
            });

            el.addEventListener('mouseleave', () => {
                window.cancelAnimationFrame(frameId);
                el.textContent = originalText;
            });
        });
    }
}