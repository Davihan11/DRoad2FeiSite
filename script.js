/** * D1 SITE LOGIC & INTERACTIVE EFFECTS
 */

// 1. NAVIGATION
function nav(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    
    document.getElementById(id).classList.add('active');
    document.getElementById('nav-' + id).classList.add('active');
}

// 2. COUNTDOWN TIMER
function updateCD() {
    const target = new Date('2026-04-24T10:00:00');
    const now = new Date();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-d').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-h').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-m').textContent = String(m).padStart(2, '0');
    document.getElementById('cd-s').textContent = String(s).padStart(2, '0');
}
setInterval(updateCD, 1000);
updateCD();

// 3. ROBOT CAROUSEL
let current = 0;
const total = 4;
const dotsEl = document.getElementById('carDots');

// Init dots
for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goTo(i);
    dotsEl.appendChild(d);
}

function goTo(idx) {
    current = (idx + total) % total;
    document.getElementById('carTrack').style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
}

function move(dir) { goTo(current + dir); }

// 4. MOUSE TRAIL (NEON PATH)
const canvas = document.getElementById('trail-canvas');
const ctx = canvas.getContext('2d');
let trail = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

window.addEventListener('mousemove', (e) => {
    trail.push({x: e.clientX, y: e.clientY, time: Date.now()});
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    trail = trail.filter(p => Date.now() - p.time < 500);
    if (trail.length > 1) {
        for (let i = 0; i < trail.length - 1; i++) {
            const age = Date.now() - trail[i + 1].time;
            const alpha = Math.max(0, 1 - age / 500);
            ctx.strokeStyle = `rgba(0, 195, 255, ${alpha})`;
            ctx.lineWidth = alpha * 4 + 1;
            ctx.shadowColor = '#00c3ff';
            ctx.shadowBlur = 10 * alpha;
            ctx.beginPath();
            ctx.moveTo(trail[i].x, trail[i].y);
            ctx.lineTo(trail[i + 1].x, trail[i + 1].y);
            ctx.stroke();
        }
    }
    requestAnimationFrame(animate);
}
animate();

function showCopyToast(message) {
    const toast = document.getElementById('copy-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    toast.classList.remove('hide');
    clearTimeout(window.copyToastTimeout);
    window.copyToastTimeout = setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hide');
    }, 1400);
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.copy-link').forEach(button => {
        button.addEventListener('click', async () => {
            const value = button.dataset.copy;
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                showCopyToast(`Copied ${value}`);
            } catch (err) {
                const textarea = document.createElement('textarea');
                textarea.value = value;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.focus();
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showCopyToast(`Copied ${value}`);
            }
        });
    });
});