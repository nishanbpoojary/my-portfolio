/* ─── Loading Screen ─────────────────────────────────────────── */
const loader        = document.getElementById('loader');
const loaderFill    = document.getElementById('loaderBarFill');
const loaderTyped   = document.getElementById('loaderTyped');
const loaderWelcome = document.getElementById('loaderWelcome');
const loaderRing    = document.getElementById('loaderRing');
const loaderCanvas  = document.getElementById('loaderCanvas');
const ctx           = loaderCanvas.getContext('2d');

let fillInterval;

// ── Particle burst ───────────────────────────────────────────────
function burstParticles() {
  loaderCanvas.width  = loaderCanvas.offsetWidth;
  loaderCanvas.height = loaderCanvas.offsetHeight;

  const cx     = loaderCanvas.width  / 2;
  const cy     = loaderCanvas.height / 2;
  const colors = ['#C1272D','#D4A017','#1B5E20','#FDF5E6','#8B0000','#D4A017','#4ade80'];

  const particles = Array.from({ length: 60 }, () => {
    const angle  = Math.random() * Math.PI * 2;
    const speed  = 2.5 + Math.random() * 5;
    const size   = 3 + Math.random() * 4;
    const isRect = Math.random() > 0.5;
    return {
      x: cx, y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      gravity: 0.12 + Math.random() * 0.08,
      isRect,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
    };
  });

  function draw() {
    ctx.clearRect(0, 0, loaderCanvas.width, loaderCanvas.height);
    let alive = false;
    particles.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.alpha -= 0.018;
      p.rotation += p.rotSpeed;
      if (p.alpha <= 0) return;
      alive = true;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle   = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      if (p.isRect) {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    if (alive) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, loaderCanvas.width, loaderCanvas.height);
  }
  requestAnimationFrame(draw);
}

// ── Public: start loader animations ─────────────────────────────
export function initLoader() {
  document.body.classList.add('loading');

  // Typed name
  const loaderName = 'NISHAN';
  let loaderCharIndex = 0;
  const typeInterval = setInterval(() => {
    loaderTyped.textContent = loaderName.slice(0, ++loaderCharIndex);
    if (loaderCharIndex === loaderName.length) {
      clearInterval(typeInterval);
      setTimeout(() => loaderWelcome.classList.add('visible'), 200);
    }
  }, 120);

  // Progress bar fill
  let fillProgress = 0;
  fillInterval = setInterval(() => {
    const remaining = 100 - fillProgress;
    fillProgress += remaining * 0.06;
    loaderFill.style.width = Math.min(fillProgress, 99).toFixed(1) + '%';
  }, 30);
}

// ── Public: dismiss loader (call only after components are ready) ─
export function dismissLoader() {
  clearInterval(fillInterval);
  loaderFill.style.width = '100%';

  setTimeout(() => {
    loaderRing.classList.add('done');
    burstParticles();
  }, 150);

  setTimeout(() => loaderWelcome.classList.remove('visible'), 800);

  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 1400);
}
