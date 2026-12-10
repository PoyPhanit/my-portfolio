export interface CaseStudyItem {
    id: string;
    index: string;
    category: string;
    title: string;
    subtitle: string;
    client: string;
    role: string;
    year: string;
    deliverable: string;
    imageUrl: string;
    challenge: string;
    execution: string;
    tools: string[];
    palette: string[];
}

export const CASE_STUDIES: CaseStudyItem[] = [
    {
        id: 'visual-identity',
        index: '01 / 04',
        category: 'BRANDING & POSTER DESIGN',
        title: 'PEPY Youth Event & Editorial Visual System',
        subtitle:
            'A bold, high-contrast poster and digital invitation suite crafted to unify student-led community gatherings and educational campaigns.',
        client: 'PEPY Empowering Youth',
        role: 'Lead Graphic Designer',
        year: '2026',
        deliverable: 'Key Visuals & Print Suite',
        imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85',
        challenge:
            'Needed a visual language energetic enough to attract youth participation while maintaining clean typographic hierarchy across print posters and social formats.',
        execution:
            'Built a modular Swiss-inspired grid anchored by stark monochrome photography, kinetic display typography, and sharp crimson focal accents for instant readability.',
        tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva Pro'],
        palette: ['#0A0A0A', '#E63926', '#F5F1EC', '#262629']
    },
    {
        id: 'cinematic-color',
        index: '02 / 04',
        category: 'VIDEO PRODUCTION & COLOR GRADING',
        title: 'Atmospheric Storytelling & Node Color Grading',
        subtitle:
            'Short-form and documentary visual storytelling engineered with custom DaVinci Resolve node trees, filmic halation, and rhythmic pacing.',
        client: 'Creative Production',
        role: 'Director & Colorist',
        year: '2026',
        deliverable: '4K Master & Social Cuts',
        imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1400&q=85',
        challenge:
            'Raw outdoor footage suffered from harsh midday highlights and flat shadow roll-off that diluted emotional depth.',
        execution:
            'Constructed a multi-node pipeline in DaVinci Resolve separating skin-tone qualifiers from environmental shadows, balancing warm highlights against deep cinematic blacks.',
        tools: ['DaVinci Resolve', 'Premiere Pro', 'CapCut'],
        palette: ['#0D1117', '#D94E34', '#E8D5B7', '#1F2933']
    },
    {
        id: 'cyber-edr-ui',
        index: '03 / 04',
        category: 'UI/UX & SYSTEMS INTERFACE',
        title: 'Threat Monitor EDR — Tactical Security Console',
        subtitle:
            'A dark-mode endpoint detection dashboard featuring real-time process telemetry, halftone biometric lock screens, and zero-latency visual hierarchy.',
        client: 'R&D Security Concept',
        role: 'UI Designer & C#/C++ Dev',
        year: '2026',
        deliverable: 'Desktop App UI & Shaders',
        imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85',
        challenge:
            'Security analysts face cognitive overload when monitoring dozens of live network sockets, kernel services, and process trees simultaneously.',
        execution:
            'Designed a glassmorphic dark command center that isolates critical threat anomalies in high-contrast crimson while keeping routine telemetry muted and scannable.',
        tools: ['C# WPF', 'C++ ImGui', 'Figma', 'Photoshop'],
        palette: ['#080A0C', '#E63926', '#10B981', '#E2E8F0']
    },
    {
        id: 'creative-web-webgl',
        index: '04 / 04',
        category: 'CREATIVE CODING & WEBGL',
        title: 'Interactive Halftone & GLSL Portfolio Architecture',
        subtitle:
            'Hardware-accelerated personal portfolio combining Three.js instanced shaders, Matter.js rigid-body physics, and magnetic micro-interactions.',
        client: 'Personal Flagship',
        role: 'Creative Technologist',
        year: '2026',
        deliverable: 'Vite + TypeScript Web App',
        imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=85',
        challenge:
            'Most static portfolios fail to demonstrate both visual design taste and real-time engineering capability within the first ten seconds.',
        execution:
            'Engineered custom vertex and fragment shaders in GLSL paired with TypeScript physics modules to maintain 60fps interactivity without sacrificing editorial clarity.',
        tools: ['TypeScript', 'Three.js / GLSL', 'GSAP', 'Vite'],
        palette: ['#0A0A0A', '#E63926', '#F5F1EC', '#18181B']
    }
];