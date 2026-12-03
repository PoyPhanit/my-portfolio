// ============================================================
// បញ្ជីមតិវាយតម្លៃទាំង ៥ (WORDS WORTH QUOTING)
// ============================================================
const testimonialQuotes = [
    {
        num: "01",
        quote: "Phanit found the story inside our brand that we had been circling for years. Our visuals finally sound like us — and people noticed within a week.",
        author: "Daniel Okafor",
        role: "FOUNDER, NORTHFIELD COFFEE",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
        num: "02",
        quote: "The cleanest layout that has ever landed in my inbox. I barely touched it, the audience engaged for weeks, and he hit every single deadline.",
        author: "Marco Bellini",
        role: "EDITOR-IN-CHIEF, MARGIN NOTES",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    },
    {
        num: "03",
        quote: "Six creative sessions with Phanit did more for my visual identity than two years of experimenting alone. He is honest, generous, and sharp.",
        author: "Thomas Reid",
        role: "CREATIVE DIRECTOR, SMALL HOURS",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
    },
    {
        num: "04",
        quote: "Our new campaign posters doubled engagement in a month. More importantly, people finally remember what we actually stand for.",
        author: "Kenji Ito",
        role: "CEO, ATLAS TRAVEL CO.",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
    },
    {
        num: "05",
        quote: "He took a messy brief, asked the three questions nobody else asked, and came back with the exact visual story. We have worked together ever since.",
        author: "James Whitfield",
        role: "PUBLISHER, KESTREL BOOKS",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
    }
];

function initTestimonialsStack() {
    const section = document.getElementById('testimonials');
    const stage = document.getElementById('testimonials-stage');

    if (!section || !stage) return;
    stage.innerHTML = '';

    const total = testimonialQuotes.length;

    // ១. បង្កើតកាត Glassy Black ទាំង ៥ និងបំបែកអត្ថបទជាពាក្យនីមួយៗសម្រាប់ចលនាច្បាស់ម្តងមួយពាក្យ
    const cardItems = testimonialQuotes.map((item, idx) => {
        const card = document.createElement('article');
        card.className = 'quote-card';
        card.style.zIndex = 10 + idx;

        const fullQuote = `“${item.quote}”`;
        const wordsHtml = fullQuote
            .split(' ')
            .map(word => `<span class="quote-word">${word}</span>`)
            .join(' ');

        card.innerHTML = `
            <div class="quote-big-num">${item.num}</div>
            <p class="quote-body">${wordsHtml}</p>
            <div class="quote-author-row">
                <div class="quote-avatar">
                    <img src="${item.avatar}" alt="${item.author}">
                </div>
                <div>
                    <div class="quote-author-name">${item.author}</div>
                    <div class="quote-author-role">${item.role}</div>
                </div>
            </div>
        `;

        stage.appendChild(card);
        return {
            el: card,
            words: Array.from(card.querySelectorAll('.quote-word'))
        };
    });

    // ២. គណនាចលនា៖
    // - 0.00 -> 0.07: ឃើញអក្សរ WORDS WORTH QUOTING ពេញអេក្រង់មុន
    // - 0.07 -> 0.93: កាតនីមួយៗរំកិលឡើងមកកណ្តាល + ពាក្យនីមួយៗរត់ច្បាស់ពីព្រាលទៅច្បាស់
    // - 0.93 -> 1.00: ឈប់នៅកាត 05 បន្តិចមុននឹងបន្តទៅ Footer
    const timelineState = { progress: 0 };

    function renderTestimonials() {
        const vh = window.innerHeight;
        const p = timelineState.progress;

        const activeStart = 0.07;
        const activeEnd = 0.93;
        const slotSpan = (activeEnd - activeStart) / total;

        cardItems.forEach((item, i) => {
            const slotStart = activeStart + i * slotSpan;
            const slotEnd = slotStart + slotSpan;

            if (p <= slotStart) {
                // កាតមិនទាន់ឡើងមកដល់ (លាក់នៅខាងក្រោមអេក្រង់)
                item.el.style.transform = `translate3d(0px, ${vh * 0.85}px, 0px)`;
                item.el.style.opacity = '0';
                setWordsBlur(item.words, 0);
            } else if (p < slotEnd) {
                // កាតកំពុងសកម្មក្នុងវេនរបស់វា
                const localT = (p - slotStart) / slotSpan; // 0 -> 1

                // ៤០% ដំបូង៖ កាតរំកិលឡើងមកចំកណ្តាល
                const slideRatio = 0.40;
                if (localT < slideRatio) {
                    const st = localT / slideRatio;
                    const eased = 1 - Math.pow(1 - st, 3);
                    const y = (1 - eased) * (vh * 0.72);
                    item.el.style.transform = `translate3d(0px, ${y.toFixed(1)}px, 0px)`;
                    item.el.style.opacity = Math.min(1, st * 2.2).toFixed(3);
                    setWordsBlur(item.words, 0);
                } else {
                    // ៦០% បន្ទាប់៖ កាតឈរនៅកណ្តាល ហើយអក្សររត់ច្បាស់ម្តងមួយពាក្យៗ
                    const revealT = (localT - slideRatio) / (1 - slideRatio);
                    item.el.style.transform = `translate3d(0px, 0px, 0px)`;
                    item.el.style.opacity = '1';
                    setWordsBlur(item.words, revealT);
                }
            } else {
                // កាតដែលមានកាតថ្មីឡើងមកគ្របពីលើហើយ
                item.el.style.transform = `translate3d(0px, 0px, 0px)`;
                item.el.style.opacity = '1';
                setWordsBlur(item.words, 1);
            }
        });
    }

    // អនុគមន៍ធ្វើឲ្យពាក្យនីមួយៗរត់ច្បាស់ពីឆ្វេងទៅស្តាំ (Blur -> Sharp)
    function setWordsBlur(words, revealT) {
        const count = words.length;
        const spread = 5; // ចំនួនពាក្យដែលកំពុងប្តូរព្រាលព្រមគ្នា

        words.forEach((wordEl, idx) => {
            if (revealT <= 0) {
                wordEl.style.opacity = '0.24';
                wordEl.style.filter = 'blur(4.5px)';
                return;
            }
            if (revealT >= 1) {
                wordEl.style.opacity = '1';
                wordEl.style.filter = 'blur(0px)';
                return;
            }

            const cursor = revealT * (count + spread);
            const wordProgress = Math.max(0, Math.min(1, (cursor - idx) / spread));

            const opacity = 0.24 + wordProgress * 0.76;
            const blurPx = (1 - wordProgress) * 4.5;

            wordEl.style.opacity = opacity.toFixed(2);
            wordEl.style.filter = `blur(${blurPx.toFixed(2)}px)`;
        });
    }

    renderTestimonials();
    window.addEventListener('resize', renderTestimonials);

    gsap.to(timelineState, {
        progress: 1,
        ease: "none",
        onUpdate: renderTestimonials,
        scrollTrigger: {
            trigger: "#testimonials",
            start: "top top",
            end: "+=480%",
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    window.addEventListener('load', () => {
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTestimonialsStack);
} else {
    initTestimonialsStack();
}