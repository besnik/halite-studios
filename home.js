// The home page's two small effects: faint salt crystals that drift up behind the page and step
// aside from the pointer, and the logo that tilts towards it. The page works without them.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Particles
const canvas = document.querySelector('.particles');
const context = canvas.getContext('2d');
const MARGIN = 18; // how far a particle leaves the screen before it returns on the other side
const REACH = 125; // how near the pointer pushes a particle away
const FAR = -9999;
const pointer = { x: FAR, y: FAR };
let width = 0;
let height = 0;
let particles = [];
let frame = 0;

function createParticle() {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: 2.8 + Math.random() * 4.4,
    filled: Math.random() > 0.45,
    speedX: (Math.random() - 0.5) * 0.16,
    speedY: -(0.06 + Math.random() * 0.2),
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.008,
    alpha: 0.14 + Math.random() * 0.24,
    parallax: 0.05 + Math.random() * 0.16,
  };
}

const wrap = (value, length) => ((value % length) + length) % length;

function draw() {
  const still = reduced.matches;
  const scroll = still ? 0 : window.scrollY;
  context.clearRect(0, 0, width, height);
  for (const p of particles) {
    const y = wrap(p.y - scroll * p.parallax, height + 2 * MARGIN) - MARGIN;
    if (!still) {
      p.x += p.speedX;
      p.y += p.speedY;
      p.angle += p.spin;
      const dx = p.x - pointer.x;
      const dy = y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < REACH && distance > 0.1) {
        const push = ((REACH - distance) / REACH) * 0.65;
        p.x += (dx / distance) * push;
        p.y += (dy / distance) * push;
      }
      p.x = wrap(p.x + MARGIN, width + 2 * MARGIN) - MARGIN;
    }
    context.save();
    context.translate(p.x, y);
    context.rotate(p.angle);
    if (p.filled) {
      context.fillStyle = `rgb(244 244 245 / ${p.alpha * 0.55})`;
      context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    }
    context.strokeStyle = `rgb(250 250 250 / ${p.alpha})`;
    context.lineWidth = 0.9;
    context.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
    context.restore();
  }
}

// Reduced motion: one still picture instead of the animation.
function run() {
  draw();
  frame = reduced.matches ? 0 : requestAnimationFrame(run);
}

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const previousWidth = width;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  // A phone changes only the height when its address bar hides: keep the particles then.
  if (width !== previousWidth) {
    const count = Math.min(54, Math.max(20, Math.floor((width * height) / 21000)));
    particles = Array.from({ length: count }, createParticle);
  }
  draw();
}

function movePointer(x, y) {
  pointer.x = x;
  pointer.y = y;
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (event) => movePointer(event.clientX, event.clientY), { passive: true });
document.documentElement.addEventListener('mouseleave', () => movePointer(FAR, FAR));
reduced.addEventListener('change', () => {
  cancelAnimationFrame(frame);
  run();
});
resize();
run();

// Logo
const tilt = document.querySelector('.tilt');
const logo = tilt.querySelector('img');
tilt.addEventListener('mousemove', (event) => {
  if (reduced.matches) return;
  const box = tilt.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  logo.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 24}deg)`;
});
tilt.addEventListener('mouseleave', () => {
  logo.style.transform = '';
});
