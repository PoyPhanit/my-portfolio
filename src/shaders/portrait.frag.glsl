varying float vProgress;
varying float vIsPupil;
varying float vScale;
varying float vKeepOnScatter;
varying float vNormY;

void main() {
    vec3 creamColor   = vec3(0.961, 0.945, 0.925); // #f5f1ec
    vec3 crimsonColor = vec3(0.902, 0.224, 0.149); // #e63926
    vec3 pureWhite    = vec3(1.0, 1.0, 1.0);

    // គ្រាប់ភាគច្រើនមានពណ៌ Cream ស្អាត ហើយមានគ្រាប់ពណ៌ក្រហមលាយតិចៗពេលហោះ
    float redAccent = step(0.84, vKeepOnScatter) * (1.0 - smoothstep(0.5, 0.95, vProgress));
    vec3 color = mix(creamColor, crimsonColor, redAccent);

    float baseAlpha = mix(0.88, 0.68, smoothstep(0.3, 0.65, vScale));

    // រំលាយគែមអាវខាងក្រោមឲ្យចូលផ្ទៃខ្មៅយ៉ាងរលូនពេលផ្គុំរួច
    float bottomFade = 1.0 - smoothstep(0.84, 1.0, vNormY) * smoothstep(0.4, 0.9, vProgress);

    // កាត់បន្ថយចំនួនគ្រាប់ពេលហោះពេញអេក្រង់ កុំឲ្យមើលទៅរញ៉េរញ៉ៃ
    float scatterVisibility = mix(vKeepOnScatter, 1.0, smoothstep(0.35, 0.88, vProgress));
    float finalAlpha = baseAlpha * bottomFade * scatterVisibility;

    if (vIsPupil > 0.5) {
        color = pureWhite;
        finalAlpha = smoothstep(0.45, 0.9, vProgress);
    }

    if (finalAlpha < 0.02) discard;

    gl_FragColor = vec4(color, finalAlpha);
}