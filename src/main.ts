import { WebGLHalftonePortrait } from './webgl-portrait';
import { MagneticCursorAndVelocityFX } from './cursor-fx';
import { GlassyCaseStudyDrawer } from './case-drawer';
import { InteractiveContactAndClock } from './contact-brief';
import { CommandPaletteAndKineticFX } from './command-palette';
import { HeroLanternAndVisualsFX } from './hero-fx';

function bootstrapPortfolioFX(): void {
    new HeroLanternAndVisualsFX();

    new WebGLHalftonePortrait({
        containerId: 'ts-webgl-stage'
    });

    const caseDrawer = new GlassyCaseStudyDrawer();
    const contactBrief = new InteractiveContactAndClock();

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