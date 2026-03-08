/* ─── Hero Effects: Particles + Wagon Wheel ──────────────────── */

// ── Stadium Dust Particles ────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const particles = [];
  let animId;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width  = canvas.offsetWidth  * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);
  }
  resize();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  for (let i = 0; i < 75; i++) {
    particles.push({
      x:      Math.random() * canvas.offsetWidth,
      y:      Math.random() * canvas.offsetHeight,
      size:   Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -Math.random() * 0.35 - 0.08,
      opacity: Math.random() * 0.4 + 0.08,
      pulse:  Math.random() * Math.PI * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    const w = canvas.offsetWidth, h = canvas.offsetHeight;

    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.pulse += 0.018;

      if (p.y < -10) p.y = h + 10;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const op = p.opacity * (0.5 + Math.sin(p.pulse) * 0.5);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253,245,230,${op})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,160,23,${op * 0.12})`;
      ctx.fill();
    });

    animId = requestAnimationFrame(draw);
  }
  draw();
})();

// ── Mouse reactive glow ───────────────────────────────────────
(function initMouseGlow() {
  const hero = document.getElementById('hero');
  const glow = document.getElementById('heroRadialGlow');
  if (!hero || !glow) return;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
    glow.style.background = [
      `radial-gradient(ellipse at ${x}% ${y}%, rgba(193,39,45,0.07) 0%, transparent 50%)`,
      `radial-gradient(ellipse at 80% 20%, rgba(212,160,23,0.04) 0%, transparent 40%)`,
      `radial-gradient(ellipse at 20% 80%, rgba(27,94,32,0.03)  0%, transparent 40%)`,
    ].join(', ');
  }, { passive: true });
})();

// ── Wagon Wheel SVG ───────────────────────────────────────────
(function buildWagonWheel() {
  const wrap = document.getElementById('wagonWheelWrap');
  if (!wrap) return;

  const size   = wrap.clientWidth  || 360;
  const center = size / 2;
  const maxR   = size * 0.42;
  const ns     = 'http://www.w3.org/2000/svg';

  const shots = [
    { angle: 15,  length: 0.95, color: '#C1272D' },
    { angle: 45,  length: 0.70, color: '#D4A017' },
    { angle: 75,  length: 0.85, color: '#E63946' },
    { angle: 110, length: 0.60, color: '#D4A017' },
    { angle: 140, length: 0.90, color: '#C1272D' },
    { angle: 170, length: 0.75, color: '#F5C542' },
    { angle: 200, length: 0.88, color: '#E63946' },
    { angle: 225, length: 0.65, color: '#D4A017' },
    { angle: 260, length: 0.92, color: '#C1272D' },
    { angle: 290, length: 0.55, color: '#F5C542' },
    { angle: 315, length: 0.82, color: '#E63946' },
    { angle: 340, length: 0.70, color: '#D4A017' },
  ];

  const curves = [18, -22, 15, -18, 20, -16, 24, -20, 16, -25, 19, -14];

  function el(tag, attrs = {}) {
    const e = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    return e;
  }

  function anim(attrs = {}) {
    return el('animate', attrs);
  }

  const svg = el('svg', {
    width: size, height: size,
    viewBox: `0 0 ${size} ${size}`,
    style: 'overflow:visible;width:100%;height:100%',
  });

  // Defs
  const defs = el('defs');

  const radGrad = el('radialGradient', { id: 'wgGlow', cx: '50%', cy: '50%', r: '50%' });
  const s1 = el('stop', { offset: '0%',   'stop-color': '#C1272D', 'stop-opacity': '0.07' });
  const s2 = el('stop', { offset: '100%', 'stop-color': 'transparent', 'stop-opacity': '0' });
  radGrad.append(s1, s2);

  const filt = el('filter', { id: 'wgShot' });
  const blur = el('feGaussianBlur', { stdDeviation: '2.5', result: 'blur' });
  const merge = el('feMerge');
  merge.append(el('feMergeNode', { in: 'blur' }), el('feMergeNode', { in: 'SourceGraphic' }));
  filt.append(blur, merge);
  defs.append(radGrad, filt);
  svg.appendChild(defs);

  // Ambient glow
  svg.appendChild(el('circle', { cx: center, cy: center, r: maxR * 1.2, fill: 'url(#wgGlow)' }));

  // Outer boundary ring (slow rotate, dashed)
  const outerRing = el('circle', {
    cx: center, cy: center, r: maxR,
    fill: 'none', stroke: '#C1272D', 'stroke-width': '1.5',
    'stroke-dasharray': '4 6', opacity: '0.3',
  });
  const rot = el('animateTransform', {
    attributeName: 'transform', type: 'rotate',
    from: `0 ${center} ${center}`, to: `360 ${center} ${center}`,
    dur: '60s', repeatCount: 'indefinite',
  });
  outerRing.appendChild(rot);
  svg.appendChild(outerRing);

  // 30-yard circle
  svg.appendChild(el('circle', {
    cx: center, cy: center, r: maxR * 0.65,
    fill: 'none', stroke: '#1B5E20', 'stroke-width': '1',
    'stroke-dasharray': '3 5', opacity: '0.25',
  }));

  // Inner circle
  svg.appendChild(el('circle', {
    cx: center, cy: center, r: maxR * 0.3,
    fill: 'none', stroke: '#D4A017', 'stroke-width': '0.8', opacity: '0.15',
  }));

  // Pitch rect at centre
  svg.appendChild(el('rect', {
    x: center - 5, y: center - 18, width: 10, height: 36,
    fill: '#1B5E20', opacity: '0.12', rx: '2',
  }));

  // Shot lines + impact dots
  shots.forEach((shot, i) => {
    const rad    = (shot.angle * Math.PI) / 180;
    const endX   = center + Math.cos(rad) * maxR * shot.length;
    const endY   = center + Math.sin(rad) * maxR * shot.length;
    const midX   = (center + endX) / 2;
    const midY   = (center + endY) / 2;
    const perpR  = rad + Math.PI / 2;
    const curve  = curves[i];
    const cpX    = midX + Math.cos(perpR) * curve;
    const cpY    = midY + Math.sin(perpR) * curve;
    const sLen   = maxR * shot.length;
    const t      = 1.5 + i * 0.12;

    const g = el('g');

    const path = el('path', {
      d: `M ${center} ${center} Q ${cpX} ${cpY} ${endX} ${endY}`,
      fill: 'none', stroke: shot.color, 'stroke-width': '1.8',
      opacity: '0', filter: 'url(#wgShot)',
    });
    path.appendChild(anim({ attributeName: 'opacity', values: '0;0.65;0.4', dur: '0.6s', begin: `${t}s`, fill: 'freeze' }));
    path.appendChild(anim({ attributeName: 'stroke-dasharray', values: `0 ${sLen * 2};${sLen * 1.3} ${sLen}`, dur: '0.5s', begin: `${t}s`, fill: 'freeze' }));
    g.appendChild(path);

    const dot = el('circle', { cx: endX, cy: endY, r: '0', fill: shot.color, opacity: '0' });
    dot.appendChild(anim({ attributeName: 'r',       values: '0;4;2.5',     dur: '0.4s', begin: `${t + 0.3}s`, fill: 'freeze' }));
    dot.appendChild(anim({ attributeName: 'opacity', values: '0;0.9;0.6',   dur: '0.4s', begin: `${t + 0.3}s`, fill: 'freeze' }));
    g.appendChild(dot);

    svg.appendChild(g);
  });

  // Centre dot
  const cDot = el('circle', { cx: center, cy: center, r: '4', fill: '#FDF5E6', opacity: '0.9' });
  cDot.appendChild(anim({ attributeName: 'r',       values: '4;6;4',       dur: '2s', repeatCount: 'indefinite' }));
  cDot.appendChild(anim({ attributeName: 'opacity', values: '0.9;0.5;0.9', dur: '2s', repeatCount: 'indefinite' }));
  svg.appendChild(cDot);

  // Centre pulse ring
  const cRing = el('circle', { cx: center, cy: center, r: '12', fill: 'none', stroke: '#FDF5E6', 'stroke-width': '1', opacity: '0.2' });
  cRing.appendChild(anim({ attributeName: 'r',       values: '12;22;12',    dur: '3s', repeatCount: 'indefinite' }));
  cRing.appendChild(anim({ attributeName: 'opacity', values: '0.2;0.05;0.2', dur: '3s', repeatCount: 'indefinite' }));
  svg.appendChild(cRing);

  // Labels
  ['WAGON', 'WHEEL'].forEach((txt, i) => {
    const t = el('text', {
      x: center, y: center + (i === 0 ? -12 : 4),
      'text-anchor': 'middle', 'font-family': "'JetBrains Mono',monospace",
      'font-size': '8', fill: '#D4A017', 'letter-spacing': '3', opacity: '0.5',
    });
    t.textContent = txt;
    svg.appendChild(t);
  });

  wrap.appendChild(svg);
})();
