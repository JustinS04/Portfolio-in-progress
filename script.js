// --- 1. DATA CONNECT BACKGROUND ---
const canvas = document.getElementById('data-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const mouse = { x: null, y: null, radius: 150 };

window.addEventListener('mousemove', (e) => { mouse.x = e.x; mouse.y = e.y; });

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
    particles.forEach(p => {
        p.x += p.speedX; p.y += p.speedY;
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        let dx = mouse.x - p.x;
        let dy = mouse.y - p.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(217, 119, 87, 0.2)';
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x || p.x, mouse.y || p.y);
            ctx.stroke();
        }
        ctx.fillStyle = '#82937D';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(animateParticles);
}

// --- 2. DYNAMIC TEXT CYCLING ---
const dynamicWords = ["tech, business, and people.", "quantitative finance.", "data-driven consulting."];
let wordIndex = 0;
const textElement = document.getElementById('dynamic-text');

setInterval(() => {
    textElement.style.opacity = 0;
    setTimeout(() => {
        wordIndex = (wordIndex + 1) % dynamicWords.length;
        textElement.innerText = dynamicWords[wordIndex];
        textElement.style.opacity = 1;
    }, 500);
}, 3500);

// --- 3. POLAROID SNOWFLAKES ---
const polaroid = document.querySelector('.image-card');
const snowContainer = document.querySelector('.snow-container');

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

// --- 4. MODAL LOGIC (New "Page" Content) ---
const modalData = {
    ant: {
        title: "Product Management @ Ant International",
        content: "Working at Ant International allowed me to dive deep into the world of fintech and cross-border payments. I focused on understanding user pain points and translating them into technical requirements."
    },
    angola: {
        title: "Angola Hunger Relief Project",
        content: "This project was a blend of technology and social impact. Using KoboToolbox for data collection and Looker Studio for visualization, we created a transparent system for managing aid distribution."
    },
    juris: {
        title: "Business Analyst @ JurisTech",
        content: "At JurisTech, I learned that closing a deal is about solving a problem. I worked closely with both the sales and engineering teams to bridge the gap between business needs and software capabilities."
    }
};

function openModal(id) {
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');
    const data = modalData[id];
    body.innerHTML = `<h2 style="font-family: Newsreader, serif; font-size: 2.5rem; margin-bottom: 1rem;">${data.title}</h2><p style="font-size: 1.1rem; color: #6B6466;">${data.content}</p>`;
    modal.style.display = "block";
}

function closeModal() {
    document.getElementById('project-modal').style.display = "none";
}

window.onclick = (event) => {
    if (event.target == document.getElementById('project-modal')) closeModal();
};

initCanvas();
animateParticles();
window.addEventListener('resize', initCanvas);