const CHAR_GALLERY: string[] = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85'
];

export class HeroLanternAndVisualsFX {
    private heroEl: HTMLElement | null = null;
    private shadowLayer: HTMLDivElement | null = null;
    private warmthLayer: HTMLDivElement | null = null;

    private currentX: number = 0;
    private currentY: number = 0;
    private targetX: number = 0;
    private targetY: number = 0;
    private currentRadius: number = 250;
    private targetRadius: number = 250;
    private isPointerInside: boolean = false;
    private clockStart: number = performance.now();

    constructor() {
        this.heroEl = this.findHeroSection();
        if (!this.heroEl) return;

        this.setupKeroseneLantern(this.heroEl);
        this.setupInteractiveVisualsWord(this.heroEl);
        this.animateLantern();
    }

    private findHeroSection(): HTMLElement | null {
        const direct = document.querySelector<HTMLElement>(
            '#hero, .hero, .hero-section, main > section:first-of-type'
        );
        if (direct) return direct;

        const headings = Array.from(document.querySelectorAll<HTMLElement>('h1, .hero-title'));
        const heroHeading = headings.find((el) =>
            (el.textContent?.toUpperCase() ?? '').includes('VISUALS')
        );
        return heroHeading?.closest('section') ?? heroHeading?.parentElement ?? null;
    }

    private setupKeroseneLantern(hero: HTMLElement): void {
        hero.classList.add('hero-lantern-host');
        hero.querySelectorAll('.hero-lantern-shadow, .hero-lantern-warmth').forEach((el) => el.remove());

        const rect = hero.getBoundingClientRect();
        this.currentX = rect.width * 0.72;
        this.currentY = rect.height * 0.48;
        this.targetX = this.currentX;
        this.targetY = this.currentY;

        const shadow = document.createElement('div');
        shadow.className = 'hero-lantern-shadow';

        const warmth = document.createElement('div');
        warmth.className = 'hero-lantern-warmth';

        hero.appendChild(shadow);
        hero.appendChild(warmth);

        this.shadowLayer = shadow;
        this.warmthLayer = warmth;

        hero.addEventListener('mousemove', (e: MouseEvent) => {
            const box = hero.getBoundingClientRect();
            this.isPointerInside = true;
            this.targetX = e.clientX - box.left;
            this.targetY = e.clientY - box.top;
            this.targetRadius = 310;
        });

        hero.addEventListener('mouseleave', () => {
            const box = hero.getBoundingClientRect();
            this.isPointerInside = false;
            this.targetX = box.width * 0.72;
            this.targetY = box.height * 0.48;
            this.targetRadius = 230;
        });
    }

    private setupInteractiveVisualsWord(hero: HTMLElement): void {
        // លើកឈ្មោះ "Poy Phanit" ពណ៌ក្រហមឲ្យនៅពីលើ VISUALS ជានិច្ច តែមិនរារាំង Mouse
        const allHeroNodes = Array.from(hero.querySelectorAll<HTMLElement>('span, em, i, div, p'));
        allHeroNodes.forEach((node) => {
            const txt = node.textContent?.trim() ?? '';
            if (txt === 'Poy Phanit' && !node.closest('p')?.textContent?.includes("I'm Poy Phanit")) {
                node.classList.add('hero-signature-top');
                if (node.parentElement && node.parentElement !== hero) {
                    node.parentElement.style.overflow = 'visible';
                }
            }
        });

        const headings = Array.from(hero.querySelectorAll<HTMLElement>('h1, h2, .hero-title'));
        const targetHeading = headings.find((el) =>
            (el.textContent?.toUpperCase() ?? '').includes('VISUALS')
        );
        if (!targetHeading) return;

        targetHeading.style.overflow = 'visible';

        const walker = document.createTreeWalker(targetHeading, NodeFilter.SHOW_TEXT);
        let textNode: Text | null = null;
        while (walker.nextNode()) {
            const node = walker.currentNode as Text;
            if ((node.nodeValue ?? '').toUpperCase().includes('VISUALS')) {
                textNode = node;
                break;
            }
        }

        if (!textNode || !textNode.nodeValue || !textNode.parentNode) return;

        const raw = textNode.nodeValue;
        const matchIndex = raw.toUpperCase().indexOf('VISUALS');
        if (matchIndex === -1) return;

        const beforeText = raw.slice(0, matchIndex);
        const visualsWord = raw.slice(matchIndex, matchIndex + 7);
        const afterText = raw.slice(matchIndex + 7);

        const fragment = document.createDocumentFragment();
        if (beforeText) {
            fragment.appendChild(document.createTextNode(beforeText));
        }

        visualsWord.split('').forEach((char, idx) => {
            const span = document.createElement('span');
            span.className = 'visuals-char';
            span.textContent = char;
            const imgUrl = CHAR_GALLERY[idx % CHAR_GALLERY.length];
            span.style.setProperty('--char-img', `url("${imgUrl}")`);

            span.addEventListener('pointerenter', () => {
                span.classList.add('is-lit');
            });

            span.addEventListener('pointerleave', () => {
                span.classList.remove('is-lit');
            });

            fragment.appendChild(span);
        });

        if (afterText) {
            fragment.appendChild(document.createTextNode(afterText));
        }

        textNode.parentNode.replaceChild(fragment, textNode);
    }

    private animateLantern = (): void => {
        requestAnimationFrame(this.animateLantern);
        if (!this.shadowLayer || !this.warmthLayer || !this.heroEl) return;

        const t = (performance.now() - this.clockStart) * 0.001;

        this.currentX += (this.targetX - this.currentX) * 0.12;
        this.currentY += (this.targetY - this.currentY) * 0.12;
        this.currentRadius += (this.targetRadius - this.currentRadius) * 0.08;

        const flameWave =
            Math.sin(t * 7.3) * 0.03 +
            Math.sin(t * 13.7) * 0.018 +
            Math.cos(t * 4.1) * 0.02;

        const dynamicRadius = this.currentRadius * (1 + flameWave);
        const flickerOpacity = (this.isPointerInside ? 0.96 : 0.45) + flameWave * 1.2;

        const xStr = `${this.currentX.toFixed(1)}px`;
        const yStr = `${this.currentY.toFixed(1)}px`;
        const rStr = `${dynamicRadius.toFixed(1)}px`;

        this.shadowLayer.style.setProperty('--lantern-x', xStr);
        this.shadowLayer.style.setProperty('--lantern-y', yStr);
        this.shadowLayer.style.setProperty('--lantern-radius', rStr);

        this.warmthLayer.style.setProperty('--lantern-x', xStr);
        this.warmthLayer.style.setProperty('--lantern-y', yStr);
        this.warmthLayer.style.setProperty('--lantern-radius', rStr);
        this.warmthLayer.style.setProperty('--lantern-flicker', flickerOpacity.toFixed(3));
    };
}