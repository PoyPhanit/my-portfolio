interface SocialBrand {
    name: string;
    url: string;
    svg: string;
}

const SOCIAL_BRANDS: SocialBrand[] = [
    {
        name: 'TikTok',
        url: 'https://www.tiktok.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
    },
    {
        name: 'Facebook',
        url: 'https://www.facebook.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>'
    },
    {
        name: 'Instagram',
        url: 'https://www.instagram.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>'
    },
    {
        name: 'YouTube',
        url: 'https://www.youtube.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>'
    },
    {
        name: 'Telegram',
        url: 'https://t.me/',
        svg: '<svg viewBox="0 0 24 24"><path d="M21.5 3.5L2.5 10.8c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 11.3-7.1c.5-.3 1-.1.6.2l-9.1 8.3-.3 5c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.9l3.3-15.4c.3-1.3-.5-1.9-1.7-1.4z"/></svg>'
    },
    {
        name: 'WhatsApp',
        url: 'https://wa.me/',
        svg: '<svg viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>'
    },
    {
        name: 'Threads',
        url: 'https://www.threads.net/',
        svg: '<svg viewBox="0 0 24 24"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>'
    },
    {
        name: 'SoundCloud',
        url: 'https://soundcloud.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M11.56 8.87V17h8.76c1.85-.13 2.68-1.27 2.68-2.67 0-1.48-1.12-2.67-2.58-2.67-.33 0-.65.06-.94.18-.28-2.24-2.18-3.98-4.5-3.98-1.35 0-2.56.59-3.42 1.01zm-2.18.88v7.25h1.18V9.25c-.43.11-.82.28-1.18.5zm-2.15 1.62v5.63h1.18v-5.88c-.42.02-.81.11-1.18.25zm-2.14.84v4.79h1.18v-4.92c-.41-.02-.81.03-1.18.13zm-2.15 1.15v3.64h1.18v-3.79c-.43-.03-.83.03-1.18.15zM1 14.88c0 1.17.78 2.12 1.75 2.12V12.8c-.97.06-1.75.95-1.75 2.08z"/></svg>'
    },
    {
        name: 'Pinterest',
        url: 'https://www.pinterest.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.328-.088-.792-.167-2.008.035-2.873.182-.781 1.174-4.977 1.174-4.977s-.299-.6-.299-1.486c0-1.392.807-2.431 1.811-2.431.854 0 1.267.641 1.267 1.41 0 .859-.547 2.143-.829 3.333-.236.996.499 1.808 1.481 1.808 1.778 0 3.144-1.874 3.144-4.58 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.781.744 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.472 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z"/></svg>'
    },
    {
        name: 'GitHub',
        url: 'https://github.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3z"/></svg>'
    },
    {
        name: 'X',
        url: 'https://x.com/',
        svg: '<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
    }
];

interface WaveTileNode {
    el: HTMLAnchorElement;
    u: number;
    hovered: boolean;
    hoverScale: number;
}

export class SocialWaveMarquee {
    private hostContainer: HTMLElement | null = null;
    private layerEl: HTMLDivElement | null = null;
    private pathEl: SVGPathElement | null = null;
    private tiles: WaveTileNode[] = [];
    private isAnyHovered: boolean = false;
    private lastTime: number = performance.now();

    constructor() {
        this.hostContainer = this.findQuoteContainer();
        if (!this.hostContainer) return;

        this.buildWaveLayer(this.hostContainer);
        this.updateGuidePath();

        window.addEventListener('resize', () => this.updateGuidePath());
        this.animate();
    }

    private findQuoteContainer(): HTMLElement | null {
        const sections = Array.from(document.querySelectorAll<HTMLElement>('section'));
        const quoteSection =
            sections.find((sec) => {
                const text = (sec.textContent ?? '').toUpperCase();
                return text.includes('WORDS') && text.includes('QUOTING');
            }) ?? null;

        if (!quoteSection) return null;

        const stickyInner = quoteSection.querySelector<HTMLElement>(
            '.testimonials-sticky, .quote-sticky, .sticky-wrapper, [class*="sticky"]'
        );

        return stickyInner ?? quoteSection;
    }

    private getSpanRange(width: number): { minU: number; maxU: number; spanU: number } {
        const minSpacing = width < 768 ? 64 : 88;
        const totalRequired = this.tiles.length * minSpacing;
        const spanU = Math.max(1.32, totalRequired / Math.max(width, 320));
        const minU = 0.5 - spanU * 0.5;
        const maxU = 0.5 + spanU * 0.5;
        return { minU, maxU, spanU };
    }

    private evaluateCurve(u: number, width: number, height: number): { x: number; y: number; angleDeg: number } {
        const x = u * width;
        const shifted = u - 0.5;
        const normY = 0.91 - 0.08 * shifted - 0.95 * shifted * shifted;
        const y = normY * height;

        const dyDu = height * (-0.08 - 1.9 * shifted);
        const angleRad = Math.atan2(dyDu, width);
        const angleDeg = (angleRad * 180) / Math.PI;

        return { x, y, angleDeg };
    }

    private buildWaveLayer(container: HTMLElement): void {
        container.classList.add('social-wave-host');
        container.querySelectorAll('.social-wave-layer').forEach((el) => el.remove());

        const layer = document.createElement('div');
        layer.className = 'social-wave-layer';

        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'social-wave-svg');

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('class', 'social-wave-path');
        svg.appendChild(path);
        layer.appendChild(svg);
        this.pathEl = path;

        const stream = [...SOCIAL_BRANDS, ...SOCIAL_BRANDS];

        this.tiles = stream.map((brand, idx) => {
            const theme = idx % 2 === 0 ? 'dark' : 'light';
            const anchor = document.createElement('a');
            anchor.href = brand.url;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.className = `social-wave-tile is-${theme}`;
            anchor.setAttribute('aria-label', brand.name);
            anchor.innerHTML = `${brand.svg}<span class="social-wave-tooltip">${brand.name}</span>`;

            const node: WaveTileNode = {
                el: anchor,
                u: idx / stream.length,
                hovered: false,
                hoverScale: 1
            };

            anchor.addEventListener('mouseenter', () => {
                node.hovered = true;
                this.isAnyHovered = true;
            });

            anchor.addEventListener('mouseleave', () => {
                node.hovered = false;
                this.isAnyHovered = this.tiles.some((t) => t.hovered);
            });

            layer.appendChild(anchor);
            return node;
        });

        container.appendChild(layer);
        this.layerEl = layer;

        const { minU, spanU } = this.getSpanRange(container.clientWidth || window.innerWidth);
        this.tiles.forEach((tile, idx) => {
            tile.u = minU + (idx / this.tiles.length) * spanU;
        });
    }

    private updateGuidePath(): void {
        if (!this.layerEl || !this.pathEl) return;
        const width = this.layerEl.clientWidth;
        const height = this.layerEl.clientHeight;
        if (width === 0 || height === 0) return;

        const points: string[] = [];
        const steps = 48;
        for (let i = 0; i <= steps; i++) {
            const u = -0.2 + (i / steps) * 1.4;
            const { x, y } = this.evaluateCurve(u, width, height);
            points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
        }

        this.pathEl.setAttribute('d', points.join(' '));
    }

    private animate = (): void => {
        requestAnimationFrame(this.animate);
        if (!this.layerEl) return;

        const now = performance.now();
        const dt = Math.min(0.05, (now - this.lastTime) * 0.001);
        this.lastTime = now;

        const width = this.layerEl.clientWidth;
        const height = this.layerEl.clientHeight;
        if (width === 0 || height === 0) return;

        const { minU, maxU, spanU } = this.getSpanRange(width);
        const speed = this.isAnyHovered ? 0.022 : 0.068;

        for (let i = 0; i < this.tiles.length; i++) {
            const tile = this.tiles[i];
            tile.u += speed * dt;
            if (tile.u > maxU) {
                tile.u -= spanU;
            }

            const targetScale = tile.hovered ? 1.18 : 1;
            tile.hoverScale += (targetScale - tile.hoverScale) * 0.18;

            const { x, y, angleDeg } = this.evaluateCurve(tile.u, width, height);
            const appliedAngle = tile.hovered ? angleDeg * 0.25 : angleDeg;

            tile.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${appliedAngle.toFixed(2)}deg) scale(${tile.hoverScale.toFixed(3)})`;
        }
    };
}