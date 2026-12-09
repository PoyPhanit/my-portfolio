(function initMatterToolkit() {
    const sandbox = document.getElementById('physics-sandbox');
    if (!sandbox || typeof Matter === 'undefined') return;

    const skillsData = [
        { label: "ADOBE PHOTOSHOP", style: "pill-cream" },
        { label: "DAVINCI RESOLVE", style: "pill-red" },
        { label: "PREMIERE PRO", style: "pill-dark" },
        { label: "PHOTOGRAPHY", style: "pill-cream" },
        { label: "COLOR GRADING", style: "pill-dark" },
        { label: "ILLUSTRATOR", style: "pill-cream" },
        { label: "BRAND IDENTITY", style: "pill-red" },
        { label: "VISUAL STORYTELLING", style: "pill-dark" },
        { label: "UI / UX DESIGN", style: "pill-cream" },
        { label: "CANVA PRO", style: "pill-dark" }
    ];

    let hasStarted = false;

    function startPhysicsWorld() {
        if (hasStarted) return;
        hasStarted = true;

        const { Engine, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;

        const engine = Engine.create({
            gravity: { x: 0, y: 1.05 }
        });

        let width = sandbox.clientWidth || 800;
        let height = sandbox.clientHeight || 360;

        // ១. បង្កើតជញ្ជាំង និងកម្រាលឥដ្ឋមើលមិនឃើញដើម្បីទប់ផ្លាកកុំឲ្យធ្លាក់ចេញក្រៅប្រអប់
        const wallThickness = 80;
        const ground = Bodies.rectangle(width / 2, height + wallThickness / 2, width * 2, wallThickness, {
            isStatic: true,
            restitution: 0.5,
            friction: 0.4
        });
        const leftWall = Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 3, {
            isStatic: true
        });
        const rightWall = Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 3, {
            isStatic: true
        });
        const ceiling = Bodies.rectangle(width / 2, -320, width * 2, wallThickness, {
            isStatic: true
        });

        Composite.add(engine.world, [ground, leftWall, rightWall, ceiling]);

        // ២. បង្កើតផ្លាក HTML និងភ្ជាប់ជាមួយ Matter.js Rigid Bodies
        const pillPairs = skillsData.map((item, idx) => {
            const el = document.createElement('div');
            el.className = `physics-pill ${item.style}`;
            el.innerHTML = `<span class="physics-pill-dot"></span>${item.label}`;
            sandbox.appendChild(el);

            const pillW = el.offsetWidth || 170;
            const pillH = el.offsetHeight || 44;

            const startX = (width * 0.15) + Math.random() * (width * 0.7);
            const startY = -60 - idx * 42;

            const body = Bodies.rectangle(startX, startY, pillW, pillH, {
                chamfer: { radius: pillH / 2 },
                restitution: 0.58, // កម្រិតលោតបុកគ្នា
                friction: 0.25,
                frictionAir: 0.012,
                density: 0.002,
                angle: (Math.random() - 0.5) * 0.45
            });

            Composite.add(engine.world, body);
            return { el, body, w: pillW, h: pillH };
        });

        // ៣. អនុញ្ញាតឲ្យចាប់អូស និងបោះលេងដោយ Mouse
        const mouse = Mouse.create(sandbox);
        // ដក wheel event ចេញដើម្បីកុំឲ្យប៉ះពាល់ដល់ Lenis Smooth Scroll ពេលអូសទំព័រ
        mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
        mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);

        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.18,
                render: { visible: false }
            }
        });
        Composite.add(engine.world, mouseConstraint);

        // ៤. ដំណើរការ Physics Engine និងធ្វើបច្ចុប្បន្នភាពទីតាំង HTML គ្រប់ Frame
        const runner = Runner.create();
        Runner.run(runner, engine);

        function syncDomWithPhysics() {
            pillPairs.forEach(({ el, body, w, h }) => {
                const x = body.position.x - w / 2;
                const y = body.position.y - h / 2;
                el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
            });
            requestAnimationFrame(syncDomWithPhysics);
        }
        syncDomWithPhysics();

        // កែសម្រួលជញ្ជាំងពេលប្តូរទំហំអេក្រង់
        window.addEventListener('resize', () => {
            width = sandbox.clientWidth || 800;
            height = sandbox.clientHeight || 360;
            Matter.Body.setPosition(ground, { x: width / 2, y: height + wallThickness / 2 });
            Matter.Body.setPosition(rightWall, { x: width + wallThickness / 2, y: height / 2 });
        });
    }

    // ទម្លាក់ផ្លាកជំនាញចុះមកនៅពេលអ្នកទស្សនាអូស Scroll មកដល់ផ្នែកនេះ
    if (typeof IntersectionObserver !== 'undefined') {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startPhysicsWorld();
                observer.disconnect();
            }
        }, { threshold: 0.25 });
        observer.observe(sandbox);
    } else {
        startPhysicsWorld();
    }
})();