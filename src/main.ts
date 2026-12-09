import { WebGLHalftonePortrait } from './webgl-portrait';

function initPortraitStage(): void {
    new WebGLHalftonePortrait({
        containerId: 'ts-webgl-stage'
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortraitStage);
} else {
    initPortraitStage();
}