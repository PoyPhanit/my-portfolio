import { CASE_STUDIES, CaseStudyItem } from './case-studies';

export class GlassyCaseStudyDrawer {
    private backdrop: HTMLDivElement | null = null;
    private panel: HTMLElement | null = null;
    private bodyEl: HTMLDivElement | null = null;
    private indexEl: HTMLSpanElement | null = null;

    private currentIndex: number = 0;
    private isOpen: boolean = false;

    constructor() {
        this.buildDOM();
        this.bindGlobalCaptureClick();
        this.bindGlobalEvents();
    }

    private buildDOM(): void {
        document.querySelectorAll('.case-drawer-backdrop, .case-drawer-panel').forEach((el) => el.remove());

        const backdrop = document.createElement('div');
        backdrop.className = 'case-drawer-backdrop';
        backdrop.setAttribute('data-lenis-prevent', '');

        const panel = document.createElement('aside');
        panel.className = 'case-drawer-panel';
        panel.setAttribute('aria-hidden', 'true');
        panel.setAttribute('data-lenis-prevent', '');
        panel.innerHTML = `
            <div class="case-drawer-header">
                <div class="case-drawer-index">
                    <span class="dot"></span>
                    <span id="case-drawer-counter">CASE STUDY — 01 / 04</span>
                </div>
                <button type="button" class="case-drawer-close" id="case-drawer-close-btn">
                    <span>CLOSE</span>
                    <span>[ESC]</span>
                </button>
            </div>
            <div class="case-drawer-body" id="case-drawer-body" data-lenis-prevent></div>
        `;

        document.body.appendChild(backdrop);
        document.body.appendChild(panel);

        this.backdrop = backdrop;
        this.panel = panel;
        this.bodyEl = panel.querySelector<HTMLDivElement>('#case-drawer-body');
        this.indexEl = panel.querySelector<HTMLSpanElement>('#case-drawer-counter');

        // ទប់ស្កាត់កុំឲ្យ Lenis ចាប់យកកង់ Mouse ពេលកំពុងអូសក្នុងផ្ទាំង Drawer
        panel.addEventListener('wheel', (e: WheelEvent) => {
            e.stopPropagation();
        }, { passive: true });

        panel.addEventListener('touchmove', (e: TouchEvent) => {
            e.stopPropagation();
        }, { passive: true });

        // បិទការ Scroll ទំព័រខាងក្រោយពេលអូសកង់ Mouse លើផ្ទៃងងឹត Backdrop
        backdrop.addEventListener('wheel', (e: WheelEvent) => {
            e.preventDefault();
            e.stopPropagation();
        }, { passive: false });

        backdrop.addEventListener('click', () => this.close());
        panel.querySelector('#case-drawer-close-btn')?.addEventListener('click', () => this.close());
    }

    private bindGlobalCaptureClick(): void {
        // ប្រើ Capture Phase (true) ដើម្បីចាប់យក Click មុន Script ចាស់ៗ
        document.addEventListener(
            'click',
            (e: MouseEvent) => {
                const target = e.target as HTMLElement | null;
                if (!target) return;

                // មិនប៉ះពាល់ការចុចខាងក្នុងផ្ទាំង Drawer ផ្ទាល់ និងមិនបើកផ្ទាំងរៀបរាប់លើផ្នែក (AS FEATURED IN) ឡើយ
                if (
                    target.closest('.case-drawer-panel, .case-drawer-backdrop') ||
                    target.closest('#featured, .featured-section, .featured-preview, .featured-media')
                ) {
                    return;
                }

                // ស្វែងរកកាតស្នាដៃតែក្នុងផ្នែក Selected Work និង Filmstrip ប៉ុណ្ណោះ
                const matchedCard = target.closest<HTMLElement>(
                    [
                        '.work-item',
                        '.orbit-item',
                        '.orbit-card',
                        '.filmstrip-item',
                        '.filmstrip-card',
                        '.project-card',
                        '[data-project]',
                        '#work .card',
                        '#work img',
                        '.filmstrip-section img'
                    ].join(',')
                );

                if (!matchedCard) return;

                const anchor = target.closest('a');
                if (anchor && anchor.getAttribute('href')?.startsWith('http')) {
                    return;
                }

                // រារាំង Modal ចាស់កុំឲ្យលោតចេញមក
                e.preventDefault();
                e.stopImmediatePropagation();

                const containerCard =
                    matchedCard.tagName === 'IMG'
                        ? matchedCard.parentElement ?? matchedCard
                        : matchedCard;

                const allCards = Array.from(
                    document.querySelectorAll<HTMLElement>(
                        '.work-item, .orbit-item, .orbit-card, .filmstrip-item, .filmstrip-card, [data-project]'
                    )
                );
                const detectedIdx = Math.max(0, allCards.indexOf(containerCard));

                const projectId = containerCard.dataset.project;
                let studyIndex = projectId
                    ? CASE_STUDIES.findIndex((item) => item.id === projectId)
                    : -1;

                if (studyIndex === -1) {
                    studyIndex = detectedIdx % CASE_STUDIES.length;
                }

                // ទាញយករូបភាព និងអក្សរពិតពីកាតដែលបានចុច
                const cardImg =
                    (matchedCard.tagName === 'IMG'
                        ? matchedCard.getAttribute('src')
                        : containerCard.querySelector('img')?.getAttribute('src')) ?? '';

                const cardTitle = containerCard
                    .querySelector('h1, h2, h3, h4, .title, .work-title')
                    ?.textContent?.trim();

                const cardTag = containerCard
                    .querySelector('.tag, .category, .work-tag, .work-cat, span')
                    ?.textContent?.trim();

                const baseStudy = CASE_STUDIES[studyIndex];
                const mergedStudy: CaseStudyItem = {
                    ...baseStudy,
                    imageUrl: cardImg.length > 4 ? cardImg : baseStudy.imageUrl,
                    title: cardTitle && cardTitle.length > 2 ? cardTitle : baseStudy.title,
                    category:
                        cardTag && cardTag.length > 2 && cardTag.length < 36
                            ? cardTag
                            : baseStudy.category
                };

                this.open(studyIndex, mergedStudy);
            },
            true
        );
    }

    private bindGlobalEvents(): void {
        window.addEventListener('keydown', (e: KeyboardEvent) => {
            if (!this.isOpen) return;

            if (e.key === 'Escape') {
                this.close();
            } else if (e.key === 'ArrowRight') {
                this.navigate(1);
            } else if (e.key === 'ArrowLeft') {
                this.navigate(-1);
            }
        });
    }

    public open(index: number, customStudy?: CaseStudyItem): void {
        this.currentIndex = (index + CASE_STUDIES.length) % CASE_STUDIES.length;
        const study = customStudy ?? CASE_STUDIES[this.currentIndex];

        this.renderStudy(study);

        this.isOpen = true;
        this.backdrop?.classList.add('is-open');
        this.panel?.classList.add('is-open');
        this.panel?.setAttribute('aria-hidden', 'false');

        // ចាក់សោការ Scroll ទំព័រដើម និងផ្អាក Lenis បណ្តោះអាសន្ន
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        const win = window as unknown as { lenis?: { stop?: () => void } };
        win.lenis?.stop?.();

        if (this.bodyEl) {
            this.bodyEl.scrollTop = 0;
        }
    }

    public close(): void {
        if (!this.isOpen) return;
        this.isOpen = false;
        this.backdrop?.classList.remove('is-open');
        this.panel?.classList.remove('is-open');
        this.panel?.setAttribute('aria-hidden', 'true');

        // បើកដំណើរការ Scroll ទំព័រដើម និង Lenis ឡើងវិញ
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        const win = window as unknown as { lenis?: { start?: () => void } };
        win.lenis?.start?.();
    }

    private navigate(direction: number): void {
        const nextIdx = (this.currentIndex + direction + CASE_STUDIES.length) % CASE_STUDIES.length;
        this.open(nextIdx);
    }

    private renderStudy(study: CaseStudyItem): void {
        if (!this.bodyEl) return;

        if (this.indexEl) {
            this.indexEl.textContent = `CASE STUDY — ${study.index}`;
        }

        const toolsHtml = study.tools
            .map((tool) => `<span class="case-tool-tag">${tool}</span>`)
            .join('');

        const paletteHtml = study.palette
            .map(
                (hex) => `
                <button type="button" class="case-swatch-btn" data-hex="${hex}" title="Click to copy ${hex}">
                    <span class="case-swatch-dot" style="background:${hex};"></span>
                    <span class="swatch-label">${hex}</span>
                </button>
            `
            )
            .join('');

        this.bodyEl.innerHTML = `
            <span class="case-category-pill">${study.category}</span>
            <h2 class="case-title">${study.title}</h2>
            <p class="case-subtitle">${study.subtitle}</p>

            <div class="case-hero-media">
                <img src="${study.imageUrl}" alt="${study.title}" loading="eager" />
            </div>

            <div class="case-meta-grid">
                <div class="case-meta-item">
                    <label>CLIENT / CONTEXT</label>
                    <span>${study.client}</span>
                </div>
                <div class="case-meta-item">
                    <label>MY ROLE</label>
                    <span>${study.role}</span>
                </div>
                <div class="case-meta-item">
                    <label>DELIVERABLE</label>
                    <span>${study.deliverable}</span>
                </div>
                <div class="case-meta-item">
                    <label>YEAR</label>
                    <span>${study.year}</span>
                </div>
            </div>

            <div class="case-story-grid">
                <div class="case-story-card">
                    <h4>01 / THE CHALLENGE</h4>
                    <p>${study.challenge}</p>
                </div>
                <div class="case-story-card">
                    <h4>02 / CRAFT & EXECUTION</h4>
                    <p>${study.execution}</p>
                </div>
            </div>

            <div class="case-specs-row">
                <div class="case-tools-list">${toolsHtml}</div>
                <div class="case-palette-list">${paletteHtml}</div>
            </div>

            <div class="case-drawer-footer">
                <button type="button" class="case-nav-btn" id="case-prev-btn">
                    <span>← PREV PROJECT</span>
                </button>
                <button type="button" class="case-nav-btn" id="case-inquire-btn">
                    <span>START SIMILAR PROJECT</span>
                </button>
                <button type="button" class="case-nav-btn is-primary" id="case-next-btn">
                    <span>NEXT PROJECT →</span>
                </button>
            </div>
        `;

        // ចុច Copy កូដពណ៌ Hex
        this.bodyEl.querySelectorAll<HTMLButtonElement>('.case-swatch-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const hex = btn.dataset.hex;
                const label = btn.querySelector('.swatch-label');
                if (!hex || !label) return;

                navigator.clipboard?.writeText(hex);
                label.textContent = 'COPIED!';
                window.setTimeout(() => {
                    label.textContent = hex;
                }, 1200);
            });
        });

        this.bodyEl.querySelector('#case-prev-btn')?.addEventListener('click', () => this.navigate(-1));
        this.bodyEl.querySelector('#case-next-btn')?.addEventListener('click', () => this.navigate(1));
        this.bodyEl.querySelector('#case-inquire-btn')?.addEventListener('click', () => {
            this.close();
            window.dispatchEvent(
                new CustomEvent('open-project-brief', {
                    detail: {
                        service: study.category,
                        referenceProject: study.title
                    }
                })
            );
        });
    }
}