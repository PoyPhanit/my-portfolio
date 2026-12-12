const CONTACT_EMAIL = 'phanit.nssp2025@gmail.com';
const PROFILE_AVATAR_SRC = '/images/email-profile.jpg';

const DEFAULT_NOTE_HTML =
    'Direct to my inbox — I read every brief myself<br>and reply within <strong>48 hours</strong>.';
const COPIED_NOTE_HTML =
    `<span class="en-copy-accent">Copied ${CONTACT_EMAIL}</span><br>Talk soon — reply within <strong>48 hours</strong>.`;

export class ContactEmailNote {
    private blockEl: HTMLDivElement | null = null;
    private textEl: HTMLParagraphElement | null = null;
    private resetTimerId: number = 0;

    constructor() {
        this.mountAboveEmailRow();
        if (!this.blockEl) return;

        this.observeReveal();
        this.bindCopyFeedback();
    }

    private findInsertionTarget(contactRoot: HTMLElement): HTMLElement | null {
        const candidates = Array.from(contactRoot.querySelectorAll<HTMLElement>('a, button, span, p, div'));
        let emailEl: HTMLElement | null = null;

        for (let i = 0; i < candidates.length; i++) {
            const el = candidates[i];
            if (el.children.length > 0) continue;
            if ((el.textContent ?? '').trim().toLowerCase().includes(CONTACT_EMAIL)) {
                emailEl = el;
                break;
            }
        }

        if (!emailEl) return null;

        // ឡើងរកប្រអប់ជួរដែលផ្ទុកទាំង Email និងប៊ូតុង COPY EMAIL ដោយមិនឲ្យប៉ះចំណងជើង ឬ WebGL Canvas
        let target: HTMLElement = emailEl;
        while (target.parentElement && target.parentElement !== contactRoot) {
            const parent = target.parentElement;
            const containsMajorBlock = Boolean(parent.querySelector('h1, h2, canvas'));
            if (containsMajorBlock) break;

            const parentText = (parent.textContent ?? '').toLowerCase();
            if (parentText.includes('copy') || parent.children.length <= 3) {
                target = parent;
            } else {
                break;
            }
        }

        return target;
    }

    private mountAboveEmailRow(): void {
        document.querySelectorAll('#contact-email-note').forEach((el) => el.remove());

        const contactRoot = document.querySelector<HTMLElement>('#contact, .contact-footer, footer');
        if (!contactRoot) return;

        const targetNode = this.findInsertionTarget(contactRoot);
        if (!targetNode || !targetNode.parentElement) return;

        const wrapper = document.createElement('div');
        wrapper.id = 'contact-email-note';
        wrapper.className = 'en-note-block';

        wrapper.innerHTML = `
            <button
                type="button"
                class="en-note-trigger"
                id="en-copy-trigger"
                aria-label="Copy ${CONTACT_EMAIL}"
            >
                <span class="en-avatar-wrap">
                    <span class="en-avatar-ring">
                        <img
                            class="en-avatar-img"
                            src="${PROFILE_AVATAR_SRC}"
                            alt="Poy Phanit"
                            loading="lazy"
                            decoding="async"
                        />
                        <span class="en-avatar-fallback" hidden aria-hidden="true">PP</span>
                    </span>
                    <span class="en-status-dot" aria-hidden="true"></span>
                </span>
                <p class="en-copy-text" id="en-copy-text">${DEFAULT_NOTE_HTML}</p>
            </button>
        `;

        targetNode.insertAdjacentElement('beforebegin', wrapper);

        const imgEl = wrapper.querySelector<HTMLImageElement>('.en-avatar-img');
        const fallbackEl = wrapper.querySelector<HTMLSpanElement>('.en-avatar-fallback');
        if (imgEl && fallbackEl) {
            imgEl.addEventListener('error', () => {
                imgEl.hidden = true;
                fallbackEl.hidden = false;
            });
            if (imgEl.complete && imgEl.naturalWidth === 0) {
                imgEl.hidden = true;
                fallbackEl.hidden = false;
            }
        }

        this.blockEl = wrapper;
        this.textEl = wrapper.querySelector<HTMLParagraphElement>('#en-copy-text');
    }

    private observeReveal(): void {
        if (!this.blockEl) return;

        if (!('IntersectionObserver' in window)) {
            this.blockEl.classList.add('is-visible');
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (let i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        this.blockEl?.classList.add('is-visible');
                        observer.disconnect();
                        break;
                    }
                }
            },
            { threshold: 0.25 }
        );

        observer.observe(this.blockEl);
    }

    private triggerCopiedFeedback(): void {
        if (!this.blockEl || !this.textEl) return;

        this.blockEl.classList.add('is-copied');
        this.textEl.innerHTML = COPIED_NOTE_HTML;

        window.clearTimeout(this.resetTimerId);
        this.resetTimerId = window.setTimeout(() => {
            if (!this.blockEl || !this.textEl) return;
            this.blockEl.classList.remove('is-copied');
            this.textEl.innerHTML = DEFAULT_NOTE_HTML;
        }, 3200);
    }

    private bindCopyFeedback(): void {
        const triggerBtn = this.blockEl?.querySelector<HTMLButtonElement>('#en-copy-trigger');
        triggerBtn?.addEventListener('click', () => {
            if (navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => undefined);
            }
            this.triggerCopiedFeedback();
        });

        document.addEventListener('click', (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const clickable = target?.closest<HTMLElement>('button, a');
            if (!clickable || clickable.id === 'en-copy-trigger') return;

            const label = (clickable.textContent ?? '').trim().toLowerCase();
            if (label.includes('copy email') || label.includes(CONTACT_EMAIL)) {
                this.triggerCopiedFeedback();
            }
        });
    }
}