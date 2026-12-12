import { WebGLHalftonePortrait } from './webgl-portrait';
import { MagneticCursorAndVelocityFX } from './cursor-fx';
import { GlassyCaseStudyDrawer } from './case-drawer';
import { InteractiveContactAndClock } from './contact-brief';
import { ContactEmailNote } from './email-note';
import { BookshelfColophonFooter } from './bookshelf-footer';
import { CommandPaletteAndKineticFX } from './command-palette';
import { HeroLanternAndVisualsFX } from './hero-fx';
import { SocialWaveMarquee } from './social-wave';
import { MemoryTunnelGallery } from './memory-tunnel';
import { WriteSomethingGoodSection } from './write-good';
import { TechStackMarquee } from './tech-marquee';

function bootstrapPortfolioFX(): void {
    new HeroLanternAndVisualsFX();
    new SocialWaveMarquee();
    new MemoryTunnelGallery();
    new WriteSomethingGoodSection();
    new TechStackMarquee();

    new WebGLHalftonePortrait({
        containerId: 'ts-webgl-stage'
    });

    const caseDrawer = new GlassyCaseStudyDrawer();
    const contactBrief = new InteractiveContactAndClock();
    new ContactEmailNote();
    new BookshelfColophonFooter();

    new CommandPaletteAndKineticFX({
        caseDrawer,
        contactBrief
    });

    new MagneticCursorAndVelocityFX();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapPortfolioFX);
} else {
    bootstrapPortfolioFX();
}