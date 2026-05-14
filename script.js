// --- 1. DATA CONNECT BACKGROUND ---
const canvas = document.getElementById('data-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const mouse = { x: null, y: null, radius: 150 };

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: 2,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(217, 119, 87, 0.2)';
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x || p.x, mouse.y || p.y);
            ctx.stroke();
        }
        ctx.fillStyle = '#82937D';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(animateParticles);
}

// --- 2. POLAROID SNOWFLAKES (about section photo) ---
const polaroid = document.querySelector('.about-section .image-card');
const snowContainer = document.querySelector('.about-section .snow-container');

if (polaroid && snowContainer) {
    polaroid.addEventListener('mouseenter', () => {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const snow = document.createElement('div');
                snow.style.position = 'absolute';
                snow.style.top = '-10px';
                snow.style.left = Math.random() * 100 + '%';
                snow.style.color = 'white';
                snow.innerHTML = '❄';
                snow.style.transition = 'transform 2s linear, opacity 2s';
                snowContainer.appendChild(snow);
                setTimeout(() => {
                    snow.style.transform = 'translateY(320px)';
                    snow.style.opacity = '0';
                }, 10);
                setTimeout(() => snow.remove(), 2000);
            }, i * 150);
        }
    });
}

// --- 3. MODAL (case study detail) ---
const modalData = {
    ant: {
        title: 'Designing global payment ecosystems',
        subtitle: 'Ant International',
        challenge:
            'Expanding digital payment capabilities across diverse, complex international markets.',
        outcome:
            'Designed omnichannel payment integrations for leading digital wallets. By analyzing intricate API documentation and end-to-end flows, I enabled four new payment channels across Southeast Asia. Moving beyond technical execution, I assessed the African and Korean payment landscapes, turning regulatory findings into actionable channel prioritization strategies that directly shaped regional expansion roadmaps.'
    },
    angola: {
        title: 'Driving data transformation for impact',
        subtitle: 'Angola Hunger Relief · 180DC',
        challenge: 'An organization hindered by inefficient data collection and reporting workflows.',
        outcome:
            'Led the end-to-end delivery of a complete data transformation strategy. I diagnosed critical data gaps and implemented a cohesive Google Workspace solution that streamlined collection, management, and reporting, ultimately boosting data efficiency by 95%.'
    },
    mcs: {
        title: 'Scaling community from zero to 300+',
        subtitle: 'Monash Consulting Society',
        challenge:
            'A lack of structured pathways for university students wanting to break into the consulting industry.',
        outcome:
            "Founded and grew the university's first student-led consulting society. I secured seed funding, built a 20-person committee, and launched the inaugural Stratify Pro Bono Consulting Program, partnering with top-tier firms to create a thriving 300+ member ecosystem."
    },
    juris: {
        title: 'Empowering FinTech solutions',
        subtitle: 'JurisTech',
        challenge:
            'Bridging the gap between diverse stakeholder needs and concrete software development for a mobile app.',
        outcome:
            'Spearheaded a feature enhancement project as the product owner. I consolidated requirements from over 10 stakeholders into actionable user stories and executed comprehensive SQL validation tests, identifying and resolving system discrepancies to achieve a 90% client satisfaction rate upon rollout.'
    }
};

function openModal(id) {
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');
    const data = modalData[id];
    if (!data) return;
    body.innerHTML = `
        <p style="font-size:0.9rem;color:#6B6466;margin-bottom:0.5rem;font-weight:500;">${data.subtitle}</p>
        <h2 style="font-family: Newsreader, serif; font-size: 2.25rem; margin-bottom: 1.25rem; line-height: 1.2;">${data.title}</h2>
        <p style="font-size:0.95rem;font-weight:600;color:#3A3335;margin-bottom:0.35rem;">The challenge</p>
        <p style="font-size: 1.05rem; color: #6B6466; margin-bottom: 1.25rem; line-height: 1.65;">${data.challenge}</p>
        <p style="font-size:0.95rem;font-weight:600;color:#3A3335;margin-bottom:0.35rem;">The outcome</p>
        <p style="font-size: 1.05rem; color: #6B6466; line-height: 1.65;">${data.outcome}</p>
    `;
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('project-modal').style.display = 'none';
}

window.onclick = (event) => {
    if (event.target === document.getElementById('project-modal')) closeModal();
};

initCanvas();
animateParticles();
window.addEventListener('resize', initCanvas);
