interface ShelfBook {
    id: string;
    spineLabel: string;
    coverKicker: string;
    coverHeading: string;
    coverAuthor: string;
    coverMotifSvg: string;
    fullTitle: string;
    author: string;
    shelfTag: string;
    note: string;
}

type ShelfToken =
    | { kind: 'glyph'; char: string }
    | { kind: 'book'; bookId: string };

const SHELF_BOOKS: ShelfBook[] = [
    {
        id: 'atomic-habits',
        spineLabel: 'Atomic Habits',
        coverKicker: 'TINY CHANGES',
        coverHeading: 'Atomic<br>Habits',
        coverAuthor: 'JAMES CLEAR',
        coverMotifSvg: `
            <svg class="bf-cover-motif" viewBox="0 0 96 36" aria-hidden="true">
                <circle cx="14" cy="28" r="2" fill="#d9a311"/>
                <circle cx="24" cy="26" r="2.4" fill="#d9a311"/>
                <circle cx="36" cy="22" r="2.9" fill="#d9a311"/>
                <circle cx="50" cy="17" r="3.5" fill="#d9a311"/>
                <circle cx="67" cy="11" r="4.2" fill="#d9a311"/>
                <circle cx="84" cy="6" r="2.6" fill="#141414"/>
            </svg>
        `,
        fullTitle: 'Atomic Habits',
        author: 'James Clear',
        shelfTag: 'SHELF 01 / 05 • SYSTEMS & CRAFT',
        note: 'Small daily repetitions compound into mastery — the same rhythm behind sketching, language study, and shipping cleaner code.'
    },
    {
        id: 'minimalist-entrepreneur',
        spineLabel: 'Minimalist Entrepreneur',
        coverKicker: 'BUILD PROFITABLY',
        coverHeading: 'Minimalist<br>Entrepreneur',
        coverAuthor: 'SAHIL LAVINGIA',
        coverMotifSvg: `
            <svg class="bf-cover-motif" viewBox="0 0 96 36" fill="none" stroke="#f3a683" stroke-width="1.6" aria-hidden="true">
                <path d="M22 30V16L48 6l26 10v14H22z"/>
                <rect x="42" y="20" width="12" height="10"/>
            </svg>
        `,
        fullTitle: 'The Minimalist Entrepreneur',
        author: 'Sahil Lavingia',
        shelfTag: 'SHELF 02 / 05 • INDEPENDENT BUILDING',
        note: 'Start with a real community problem, build profitably with simple tools, and keep creative work sustainable.'
    },
    {
        id: 'living-forward',
        spineLabel: 'Living Forward',
        coverKicker: 'LIFE PLAN',
        coverHeading: 'Living<br>Forward',
        coverAuthor: 'HYATT & HARKAVY',
        coverMotifSvg: `
            <svg class="bf-cover-motif" viewBox="0 0 96 36" fill="none" stroke="#7dd3fc" stroke-width="1.5" aria-hidden="true">
                <line x1="8" y1="24" x2="88" y2="24"/>
                <path d="M24 24a24 24 0 0148 0"/>
                <line x1="48" y1="4" x2="48" y2="32"/>
            </svg>
        `,
        fullTitle: 'Living Forward',
        author: 'Michael Hyatt & Daniel Harkavy',
        shelfTag: 'SHELF 03 / 05 • INTENTIONAL DESIGN',
        note: 'Drafting a clear life plan turns drifting weeks into deliberate milestones across study, work, and family.'
    },
    {
        id: 'next-millionaire',
        spineLabel: 'Next Millionaire',
        coverKicker: 'ENDURING WEALTH',
        coverHeading: 'Next<br>Millionaire',
        coverAuthor: 'STANLEY & FALLAW',
        coverMotifSvg: `
            <svg class="bf-cover-motif" viewBox="0 0 96 36" fill="none" stroke="#111111" stroke-width="1.8" aria-hidden="true">
                <rect x="10" y="22" width="14" height="10" fill="#111111"/>
                <rect x="30" y="16" width="14" height="16" fill="#111111"/>
                <rect x="50" y="10" width="14" height="22" fill="#111111"/>
                <rect x="70" y="4" width="14" height="28"/>
            </svg>
        `,
        fullTitle: 'The Next Millionaire Next Door',
        author: 'Thomas J. Stanley & Sarah Stanley Fallaw',
        shelfTag: 'SHELF 04 / 05 • DISCIPLINE & FREEDOM',
        note: 'Quiet financial habits, tracked spending, and steady self-earned income outlast flashy shortcuts.'
    },
    {
        id: 'real-estate',
        spineLabel: 'Real Book of Real Estate',
        coverKicker: 'FIELD LESSONS',
        coverHeading: 'Real Book of<br>Real Estate',
        coverAuthor: 'ROBERT KIYOSAKI',
        coverMotifSvg: `
            <svg class="bf-cover-motif" viewBox="0 0 96 36" fill="none" stroke="#e63926" stroke-width="1.6" aria-hidden="true">
                <rect x="14" y="14" width="20" height="18"/>
                <rect x="38" y="6" width="22" height="26"/>
                <rect x="64" y="12" width="18" height="20"/>
            </svg>
        `,
        fullTitle: 'The Real Book of Real Estate',
        author: 'Robert Kiyosaki',
        shelfTag: 'SHELF 05 / 05 • LONG-HORIZON ASSETS',
        note: 'Understanding cash flow, valuation, and practical real-world lessons from seasoned operators.'
    }
];

const FIRST_NAME_TOKENS: ShelfToken[] = [
    { kind: 'glyph', char: 'P' },
    { kind: 'book', bookId: 'atomic-habits' },
    { kind: 'glyph', char: 'O' },
    { kind: 'book', bookId: 'minimalist-entrepreneur' },
    { kind: 'glyph', char: 'Y' }
];

const LAST_NAME_TOKENS: ShelfToken[] = [
    { kind: 'glyph', char: 'P' },
    { kind: 'glyph', char: 'H' },
    { kind: 'book', bookId: 'living-forward' },
    { kind: 'glyph', char: 'A' },
    { kind: 'glyph', char: 'N' },
    { kind: 'book', bookId: 'next-millionaire' },
    { kind: 'glyph', char: 'I' },
    { kind: 'book', bookId: 'real-estate' },
    { kind: 'glyph', char: 'T' }
];

const FOOTER_EMAIL = 'phanit.nssp2025@gmail.com';
const DEFAULT_SHELF_HINT = '( CLICK ANY BOOK SPINE ON THE SHELF TO PULL IT OUT )';
const OPEN_SHELF_HINT = '( CLICK ANY EMPTY SPACE TO SLIDE THE BOOK BACK )';

const QUICK_LINKS: Array<{ label: string; selector: string }> = [
    { label: 'ABOUT', selector: '#about, .about-section' },
    { label: 'WORK', selector: '#work, .work-section, .projects-section' },
    { label: 'SERVICES', selector: '#services, .services-section' },
    { label: 'ARCHIVE', selector: '#memories-tunnel-section' },
    { label: 'WRITING', selector: '#write-something-section' },
    { label: 'STACK', selector: '#tech-stack-marquee' },
    { label: 'CONTACT', selector: '#contact, .contact-footer' }
];

export class BookshelfColophonFooter {
    private footerEl: HTMLElement | null = null;
    private shelfEl: HTMLDivElement | null = null;
    private wavePathEl: SVGPathElement | null = null;
    private clockEl: HTMLSpanElement | null = null;
    private emailBtnEl: HTMLButtonElement | null = null;
    private hintEl: HTMLDivElement | null = null;
    private drawerShellEl: HTMLDivElement | null = null;
    private drawerKickerEl: HTMLSpanElement | null = null;
    private drawerTitleEl: HTMLHeadingElement | null = null;
    private drawerNoteEl: HTMLParagraphElement | null = null;
    private coverStageEl: HTMLDivElement | null = null;
    private coverBookEl: HTMLDivElement | null = null;
    private coverPhotoEl: HTMLImageElement | null = null;
    private coverKickerEl: HTMLSpanElement | null = null;
    private coverHeadingEl: HTMLDivElement | null = null;
    private coverMotifEl: HTMLDivElement | null = null;
    private coverAuthorEl: HTMLSpanElement | null = null;

    private shelfNodes: HTMLElement[] = [];
    private activeBookId: string | null = null;
    private isRevealed: boolean = false;
    private lastScrollY: number = window.scrollY;
    private waveVelocity: number = 0;
    private smoothWaveTilt: number = 0;
    private emailResetTimerId: number = 0;

    constructor() {
        this.mountAsFinalSection();
        if (!this.footerEl) return;

        this.bindShelfPhysics();
        this.bindAutoDismissOnBlankClick();
        this.bindCoverTilt();
        this.bindNavigationAndActions();
        this.bindPointerSheen();
        this.startCambodiaClock();
        this.animateFrame();
    }

    private getBookById(bookId: string): ShelfBook | undefined {
        return SHELF_BOOKS.find((b) => b.id === bookId);
    }

    private renderCluster(
        tokens: ShelfToken[],
        glyphCounter: { value: number },
        bookCounter: { value: number }
    ): string {
        return tokens
            .map((token) => {
                if (token.kind === 'glyph') {
                    const idx = glyphCounter.value++;
                    const enterDelay = 120 + idx * 140;
                    const inkDelay = 420 + idx * 210;
                    return `<span class="bf-glyph" style="--enter-delay: ${enterDelay}ms; --ink-delay: ${inkDelay}ms;" aria-hidden="true">${token.char}</span>`;
                }

                const book = this.getBookById(token.bookId);
                if (!book) return '';
                const bIdx = bookCounter.value++;
                const bookDelay = 480 + bIdx * 260;

                return `
                    <button
                        type="button"
                        class="bf-book-spine"
                        data-book-id="${book.id}"
                        style="--book-delay: ${bookDelay}ms;"
                        aria-label="Inspect ${book.fullTitle} by ${book.author}"
                        aria-pressed="false"
                    >
                        <span class="bf-spine-title">${book.spineLabel}</span>
                    </button>
                `;
            })
            .join('');
    }

    private mountAsFinalSection(): void {
        document.querySelectorAll('#bookshelf-colophon-footer').forEach((el) => el.remove());

        const contactMatches = document.querySelectorAll<HTMLElement>(
            '#contact, .contact-footer, footer'
        );
        const anchorEl =
            contactMatches.length > 0 ? contactMatches[contactMatches.length - 1] : null;

        const footer = document.createElement('footer');
        footer.id = 'bookshelf-colophon-footer';
        footer.className = 'bf-footer';
        footer.setAttribute('aria-label', 'Poy Phanit reading shelf and colophon');

        const navHtml = QUICK_LINKS.map(
            (link, idx) =>
                `<a href="${link.selector.split(',')[0]}" class="bf-nav-link" data-scroll-target="${link.selector}" style="--nav-delay: ${idx * 95}ms;">${link.label}</a>`
        ).join('');

        const glyphCounter = { value: 0 };
        const bookCounter = { value: 0 };
        const firstCluster = this.renderCluster(FIRST_NAME_TOKENS, glyphCounter, bookCounter);
        const lastCluster = this.renderCluster(LAST_NAME_TOKENS, glyphCounter, bookCounter);

        footer.innerHTML = `
            <div class="bf-wave-cap" aria-hidden="true">
                <svg class="bf-wave-svg" viewBox="0 0 1440 136" preserveAspectRatio="none">
                    <path
                        id="bf-wave-path"
                        class="bf-wave-fill"
                        d="M0,98 C260,54 480,110 760,64 C1040,22 1260,44 1440,12 L1440,138 L0,138 Z"
                    />
                </svg>
            </div>

            <div class="bf-canvas" id="bf-canvas">
                <nav class="bf-top-nav" aria-label="Footer quick navigation">
                    ${navHtml}
                </nav>

                <div class="bf-shelf-stage">
                    <div class="bf-wordmark-shelf" id="bf-wordmark-shelf" role="group" aria-label="POY PHANIT bookshelf wordmark">
                        <div class="bf-word-cluster">${firstCluster}</div>
                        <span class="bf-word-gap" aria-hidden="true"></span>
                        <div class="bf-word-cluster">${lastCluster}</div>
                    </div>

                    <div class="bf-exlibris-shell" id="bf-exlibris-shell" aria-live="polite">
                        <div class="bf-exlibris-inner">
                            <div class="bf-exlibris-card" id="bf-exlibris-card">
                                <div class="bf-exlibris-meta">
                                    <span class="bf-exlibris-kicker" id="bf-exlibris-kicker"></span>
                                    <h3 class="bf-exlibris-title" id="bf-exlibris-title"></h3>
                                    <p class="bf-exlibris-note" id="bf-exlibris-note"></p>
                                </div>

                                <div class="bf-cover-stage" id="bf-cover-stage">
                                    <div class="bf-cover-book" id="bf-cover-book" data-cover-id="atomic-habits">
                                        <div class="bf-cover-face">
                                            <img class="bf-cover-photo" id="bf-cover-photo" alt="" hidden />
                                            <div>
                                                <span class="bf-cover-kicker" id="bf-cover-kicker"></span>
                                                <div class="bf-cover-heading" id="bf-cover-heading"></div>
                                            </div>
                                            <div id="bf-cover-motif"></div>
                                            <span class="bf-cover-author" id="bf-cover-author"></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bf-shelf-hint" id="bf-shelf-hint">${DEFAULT_SHELF_HINT}</div>
                </div>

                <div class="bf-meta-bar">
                    <span class="bf-meta-left" id="bf-kh-clock">SIEM REAP &amp; PHNOM PENH • ICT</span>
                    <span class="bf-meta-center">POYPHANIT.CYOU</span>
                    <button type="button" class="bf-meta-right" id="bf-email-copy-btn">${FOOTER_EMAIL}</button>
                </div>

                <div class="bf-icon-row">
                    <a
                        class="bf-square-btn"
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.162 6.838 9.488.5.087.687-.213.687-.476 0-.237-.012-1.025-.012-1.862-2.513.462-3.163-.613-3.363-1.175-.112-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.012-.662.787-.013 1.35.725 1.537 1.025.9 1.512 2.338 1.087 2.913.825.087-.65.35-1.088.637-1.338-2.225-.25-4.55-1.112-4.55-4.937 0-1.088.387-1.988 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.025a9.28 9.28 0 012.5-.337c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.338 4.687-4.563 4.937.363.313.675.913.675 1.85 0 1.338-.012 2.413-.012 2.75 0 .263.187.575.687.475A10.014 10.014 0 0022 12c0-5.525-4.475-10-10-10z"/>
                        </svg>
                    </a>
                    <a
                        class="bf-square-btn"
                        href="https://poyphanit.cyou"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="poyphanit.cyou website"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"/>
                            <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>
                        </svg>
                    </a>
                    <a
                        class="bf-square-btn"
                        href="mailto:${FOOTER_EMAIL}"
                        aria-label="Send email to ${FOOTER_EMAIL}"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2"/>
                            <path d="M3 7l9 6 9-6"/>
                        </svg>
                    </a>
                </div>

                <div class="bf-bottom-bar">
                    <span>© 2026 Poy Phanit. Signed “Phanit”.</span>
                    <button type="button" class="bf-top-btn" id="bf-back-to-top">Back to top ↑</button>
                </div>
            </div>
        `;

        if (anchorEl && anchorEl.parentElement) {
            anchorEl.insertAdjacentElement('afterend', footer);
        } else {
            document.body.appendChild(footer);
        }

        this.footerEl = footer;
        this.shelfEl = footer.querySelector<HTMLDivElement>('#bf-wordmark-shelf');
        this.wavePathEl = footer.querySelector<SVGPathElement>('#bf-wave-path');
        this.clockEl = footer.querySelector<HTMLSpanElement>('#bf-kh-clock');
        this.emailBtnEl = footer.querySelector<HTMLButtonElement>('#bf-email-copy-btn');
        this.hintEl = footer.querySelector<HTMLDivElement>('#bf-shelf-hint');
        this.drawerShellEl = footer.querySelector<HTMLDivElement>('#bf-exlibris-shell');
        this.drawerKickerEl = footer.querySelector<HTMLSpanElement>('#bf-exlibris-kicker');
        this.drawerTitleEl = footer.querySelector<HTMLHeadingElement>('#bf-exlibris-title');
        this.drawerNoteEl = footer.querySelector<HTMLParagraphElement>('#bf-exlibris-note');
        this.coverStageEl = footer.querySelector<HTMLDivElement>('#bf-cover-stage');
        this.coverBookEl = footer.querySelector<HTMLDivElement>('#bf-cover-book');
        this.coverPhotoEl = footer.querySelector<HTMLImageElement>('#bf-cover-photo');
        this.coverKickerEl = footer.querySelector<HTMLSpanElement>('#bf-cover-kicker');
        this.coverHeadingEl = footer.querySelector<HTMLDivElement>('#bf-cover-heading');
        this.coverMotifEl = footer.querySelector<HTMLDivElement>('#bf-cover-motif');
        this.coverAuthorEl = footer.querySelector<HTMLSpanElement>('#bf-cover-author');
        this.shelfNodes = Array.from(
            footer.querySelectorAll<HTMLElement>('.bf-glyph, .bf-book-spine')
        );

        if (this.coverPhotoEl) {
            this.coverPhotoEl.addEventListener('error', () => {
                if (this.coverPhotoEl) this.coverPhotoEl.hidden = true;
            });
            this.coverPhotoEl.addEventListener('load', () => {
                if (this.coverPhotoEl && this.coverPhotoEl.naturalWidth > 0) {
                    this.coverPhotoEl.hidden = false;
                }
            });
        }
    }

    private applyDominoLean(focusedEl: HTMLElement | null): void {
        const focusIdx = focusedEl ? this.shelfNodes.indexOf(focusedEl) : -1;

        for (let i = 0; i < this.shelfNodes.length; i++) {
            const node = this.shelfNodes[i];
            if (focusIdx === -1 || i === focusIdx) {
                node.style.setProperty('--nudge-x', '0px');
                node.style.setProperty('--neighbor-x', '0px');
                node.style.setProperty('--neighbor-tilt', '0deg');
                continue;
            }

            const delta = i - focusIdx;
            const distance = Math.abs(delta);
            const direction = delta > 0 ? 1 : -1;
            const falloff = Math.max(0, 1 - (distance - 1) * 0.34);
            const shiftPx = direction * falloff * 11;
            const leanDeg = direction * falloff * 3.4;

            node.style.setProperty('--nudge-x', `${shiftPx.toFixed(1)}px`);
            node.style.setProperty('--neighbor-x', `${shiftPx.toFixed(1)}px`);
            node.style.setProperty('--neighbor-tilt', `${leanDeg.toFixed(1)}deg`);
        }
    }

    private selectBook(bookId: string | null): void {
        if (!this.footerEl || !this.drawerShellEl) return;

        const targetBook = bookId ? this.getBookById(bookId) : undefined;
        if (!targetBook || this.activeBookId === targetBook.id) {
            this.activeBookId = null;
            this.drawerShellEl.classList.remove('is-open', 'is-cover-active');
            this.coverStageEl?.classList.remove('is-tilting');
            if (this.hintEl) this.hintEl.textContent = DEFAULT_SHELF_HINT;
            this.footerEl.querySelectorAll<HTMLButtonElement>('.bf-book-spine').forEach((btn) => {
                btn.classList.remove('is-pulled');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.applyDominoLean(null);
            return;
        }

        this.activeBookId = targetBook.id;
        this.drawerShellEl.classList.remove('is-cover-active');
        this.coverStageEl?.classList.remove('is-tilting');

        if (this.drawerKickerEl) this.drawerKickerEl.textContent = targetBook.shelfTag;
        if (this.drawerTitleEl) {
            this.drawerTitleEl.textContent = `${targetBook.fullTitle} — ${targetBook.author}`;
        }
        if (this.drawerNoteEl) this.drawerNoteEl.textContent = targetBook.note;
        if (this.coverBookEl) this.coverBookEl.dataset.coverId = targetBook.id;
        if (this.coverKickerEl) this.coverKickerEl.textContent = targetBook.coverKicker;
        if (this.coverHeadingEl) this.coverHeadingEl.innerHTML = targetBook.coverHeading;
        if (this.coverMotifEl) this.coverMotifEl.innerHTML = targetBook.coverMotifSvg;
        if (this.coverAuthorEl) this.coverAuthorEl.textContent = targetBook.coverAuthor;

        if (this.coverPhotoEl) {
            const nextSrc = `/images/books/${targetBook.id}.jpg`;
            const isSameSrc = this.coverPhotoEl.getAttribute('src') === nextSrc;
            this.coverPhotoEl.alt = `${targetBook.fullTitle} cover`;

            if (isSameSrc && this.coverPhotoEl.complete && this.coverPhotoEl.naturalWidth > 0) {
                this.coverPhotoEl.hidden = false;
            } else {
                this.coverPhotoEl.hidden = true;
                this.coverPhotoEl.src = nextSrc;
            }
        }

        if (this.hintEl) this.hintEl.textContent = OPEN_SHELF_HINT;

        let activeSpineBtn: HTMLElement | null = null;
        this.footerEl.querySelectorAll<HTMLButtonElement>('.bf-book-spine').forEach((btn) => {
            const isMatch = btn.dataset.bookId === targetBook.id;
            btn.classList.toggle('is-pulled', isMatch);
            btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
            if (isMatch) activeSpineBtn = btn;
        });

        this.drawerShellEl.classList.add('is-open');
        void this.drawerShellEl.offsetWidth;
        this.drawerShellEl.classList.add('is-cover-active');
        this.applyDominoLean(activeSpineBtn);
    }

    private bindShelfPhysics(): void {
        if (!this.shelfEl) return;

        this.shelfEl.addEventListener('mouseover', (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const spine = target?.closest<HTMLButtonElement>('.bf-book-spine');
            if (spine) {
                this.applyDominoLean(spine);
            }
        });

        this.shelfEl.addEventListener('mouseleave', () => {
            if (this.activeBookId && this.shelfEl) {
                const pulled = this.shelfEl.querySelector<HTMLElement>(
                    `.bf-book-spine[data-book-id="${this.activeBookId}"]`
                );
                this.applyDominoLean(pulled);
            } else {
                this.applyDominoLean(null);
            }
        });

        this.shelfEl.addEventListener('click', (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const spine = target?.closest<HTMLButtonElement>('.bf-book-spine');
            if (!spine) return;
            this.selectBook(spine.dataset.bookId ?? null);
        });
    }

    private bindAutoDismissOnBlankClick(): void {
        document.addEventListener('click', (e: MouseEvent) => {
            if (!this.activeBookId) return;
            const target = e.target as HTMLElement | null;
            if (!target) return;

            const insideCard = Boolean(target.closest('#bf-exlibris-card'));
            const onBookSpine = Boolean(target.closest('.bf-book-spine'));
            const onInteractiveControl = Boolean(target.closest('a, button'));
            if (insideCard || onBookSpine || onInteractiveControl) return;

            this.selectBook(null);
        });

        document.addEventListener('keydown', (e: KeyboardEvent) => {
            if (e.key === 'Escape' && this.activeBookId) {
                this.selectBook(null);
            }
        });
    }

    private bindCoverTilt(): void {
        if (!this.coverStageEl) return;

        this.coverStageEl.addEventListener('pointermove', (e: PointerEvent) => {
            if (!this.coverStageEl) return;
            const rect = this.coverStageEl.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;
            this.coverStageEl.classList.add('is-tilting');
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            const tiltY = -14 + nx * 22;
            const tiltX = 4 - ny * 16;
            this.coverStageEl.style.setProperty('--tilt-y', `${tiltY.toFixed(1)}deg`);
            this.coverStageEl.style.setProperty('--tilt-x', `${tiltX.toFixed(1)}deg`);
        });

        this.coverStageEl.addEventListener('pointerleave', () => {
            if (!this.coverStageEl) return;
            this.coverStageEl.classList.remove('is-tilting');
            this.coverStageEl.style.setProperty('--tilt-y', '-14deg');
            this.coverStageEl.style.setProperty('--tilt-x', '4deg');
        });
    }

    private bindNavigationAndActions(): void {
        if (!this.footerEl) return;

        const win = window as unknown as {
            lenis?: { scrollTo?: (target: HTMLElement | number) => void };
        };

        this.footerEl.querySelectorAll<HTMLAnchorElement>('.bf-nav-link').forEach((link) => {
            link.addEventListener('click', (e: MouseEvent) => {
                const selectorList = link.dataset.scrollTarget ?? '';
                const dest = selectorList ? document.querySelector<HTMLElement>(selectorList) : null;
                if (!dest) return;

                e.preventDefault();
                if (win.lenis?.scrollTo) {
                    win.lenis.scrollTo(dest);
                } else {
                    dest.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        this.footerEl.querySelector('#bf-back-to-top')?.addEventListener('click', () => {
            if (win.lenis?.scrollTo) {
                win.lenis.scrollTo(0);
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });

        this.emailBtnEl?.addEventListener('click', () => {
            if (navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(FOOTER_EMAIL).catch(() => undefined);
            }
            if (!this.emailBtnEl) return;
            this.emailBtnEl.textContent = 'COPIED — REPLY IN 48H';
            window.clearTimeout(this.emailResetTimerId);
            this.emailResetTimerId = window.setTimeout(() => {
                if (this.emailBtnEl) {
                    this.emailBtnEl.textContent = FOOTER_EMAIL;
                }
            }, 2800);
        });
    }

    private bindPointerSheen(): void {
        const canvas = this.footerEl?.querySelector<HTMLDivElement>('#bf-canvas');
        if (!canvas) return;

        canvas.addEventListener('pointermove', (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;
            const px = ((e.clientX - rect.left) / rect.width) * 100;
            const py = ((e.clientY - rect.top) / rect.height) * 100;
            canvas.style.setProperty('--bf-mx', `${px.toFixed(1)}%`);
            canvas.style.setProperty('--bf-my', `${py.toFixed(1)}%`);
        });
    }

    private startCambodiaClock(): void {
        const update = (): void => {
            if (!this.clockEl) return;
            try {
                const formatted = new Intl.DateTimeFormat('en-GB', {
                    timeZone: 'Asia/Phnom_Penh',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                }).format(new Date());
                this.clockEl.textContent = `SIEM REAP & PHNOM PENH • ${formatted} ICT`;
            } catch {
                this.clockEl.textContent = 'SIEM REAP & PHNOM PENH • ICT';
            }
        };

        update();
        window.setInterval(update, 30000);
    }

    private animateFrame = (timeMs: number = 0): void => {
        requestAnimationFrame(this.animateFrame);

        if (this.wavePathEl) {
            const currentScroll = window.scrollY;
            const delta = Math.max(-42, Math.min(42, currentScroll - this.lastScrollY));
            this.lastScrollY = currentScroll;

            this.waveVelocity += delta * 0.28;
            this.waveVelocity *= 0.88;
            this.smoothWaveTilt += (this.waveVelocity - this.smoothWaveTilt) * 0.09;

            const breath = Math.sin(timeMs * 0.00085) * 4.5;
            const leftY = 98 + breath + this.smoothWaveTilt * 0.5;
            const c1Y = 52 - breath - this.smoothWaveTilt * 0.75;
            const c2Y = 112 + breath * 1.15 + this.smoothWaveTilt * 0.8;
            const midY = 64 - breath * 0.55;
            const c3Y = 20 + breath + this.smoothWaveTilt * 0.55;
            const c4Y = 46 - breath - this.smoothWaveTilt * 0.4;
            const rightY = Math.max(4, Math.min(44, 14 - breath * 0.35 - this.smoothWaveTilt * 0.3));

            const d = `M0,${leftY.toFixed(1)} C250,${c1Y.toFixed(1)} 490,${c2Y.toFixed(1)} 760,${midY.toFixed(1)} C1040,${c3Y.toFixed(1)} 1260,${c4Y.toFixed(1)} 1440,${rightY.toFixed(1)} L1440,138 L0,138 Z`;
            this.wavePathEl.setAttribute('d', d);
        }

        if (this.footerEl && this.shelfEl) {
            const shelfRect = this.shelfEl.getBoundingClientRect();
            const viewH = window.innerHeight;
            const shelfInView = shelfRect.top < viewH * 0.76 && shelfRect.bottom > viewH * 0.1;

            if (!this.isRevealed && shelfInView) {
                this.isRevealed = true;
                this.footerEl.classList.add('is-revealed');
            } else if (this.isRevealed && shelfRect.top > viewH * 1.06) {
                this.isRevealed = false;
                this.footerEl.classList.remove('is-revealed');
            }
        }
    };
}