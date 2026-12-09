attribute vec3 aTargetPos;
attribute vec3 aScatterPos;
attribute float aScale;
attribute float aRandom;
attribute float aIsPupil;
attribute float aKeepOnScatter;
attribute float aNormY;

uniform float uTime;
uniform float uProgress;
uniform vec2 uMouse;
uniform vec2 uEyeOffset;
uniform float uBlink;

varying float vProgress;
varying float vIsPupil;
varying float vScale;
varying float vKeepOnScatter;
varying float vNormY;

float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

void main() {
    float delay = aRandom * 0.28;
    float localProgress = clamp((uProgress - delay) / max(1.0 - delay, 0.001), 0.0, 1.0);
    float eased = easeInOutCubic(localProgress);

    vec3 pos = mix(aScatterPos, aTargetPos, eased);

    // បន្ថែមចលនាកោងរសាត់តាមខ្យល់ពេលហោះឆ្លងកាត់អេក្រង់
    float arc = sin(eased * 3.14159265);
    pos.x += cos(aRandom * 6.2831) * arc * 0.55;
    pos.y += sin(aRandom * 6.2831) * arc * 0.45 + (1.0 - eased) * sin(uTime * 1.4 + aRandom * 6.28) * 0.14;

    // វិលស្រាលៗពេលកំពុងហោះ
    float spinAngle = (1.0 - eased) * (aRandom - 0.5) * 4.5;
    vec3 localVertex = position * aScale;
    float s = sin(spinAngle);
    float c = cos(spinAngle);
    localVertex.xy = mat2(c, -s, s, c) * localVertex.xy;

    // គ្រាប់ភ្នែករំកិលតាម Mouse និងព្រិចភ្នែក
    if (aIsPupil > 0.5) {
        localVertex.y *= mix(1.0, 0.1, uBlink);
        pos.xy += uEyeOffset * eased;
    }

    // រំញ័រស្រាលៗពេលអូស Mouse កាត់
    float distToMouse = distance(aTargetPos.xy, uMouse * 1.2);
    float hoverLift = smoothstep(0.38, 0.0, distToMouse) * eased * (1.0 - aIsPupil);
    pos.z += hoverLift * 0.07;

    vProgress = eased;
    vIsPupil = aIsPupil;
    vScale = aScale;
    vKeepOnScatter = aKeepOnScatter;
    vNormY = aNormY;

    vec4 worldPos = modelMatrix * vec4(pos + localVertex, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
}