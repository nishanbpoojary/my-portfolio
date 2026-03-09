/* ─── Progress Bar ───────────────────────────────────────────── */
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  const scrolled  = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width   = (scrolled / maxScroll * 100).toFixed(2) + '%';
  progressBar.style.opacity = scrolled > 0 ? '1' : '0';
}, { passive: true });

/* ─── Scroll To Top ──────────────────────────────────────────── */
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  scrollTopBtn.classList.add('launching');
  scrollTopBtn.addEventListener('animationend', () => {
    scrollTopBtn.classList.remove('launching');
  }, { once: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── Fade-in on Scroll ──────────────────────────────────────── */
const fadeTargets = [
  '.section-title', '.about-grid', '.contact-form',
  '.contact-sub', '.contact-cards', '.skills-layout',
  '.player-card', '.skill-bars'
];

document.querySelectorAll(fadeTargets.join(', ')).forEach(el => {
  if (!el.classList.contains('fade-in')) el.classList.add('fade-in');
});

// Staggered innings cards
document.querySelectorAll('.innings-card').forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = (i * 0.09) + 's';
});

// Staggered score cards
document.querySelectorAll('.score-card').forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = (i * 0.08) + 's';
});

const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        fadeObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ─── Skill Bar Animation ────────────────────────────────────── */
const skillBarsContainer = document.querySelector('.skill-bars');

if (skillBarsContainer) {
  const skillObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        skillBarsContainer.querySelectorAll('.skill-bar-fill').forEach(el => {
          el.style.width = (el.getAttribute('data-level') || '0') + '%';
        });
        skillObserver.disconnect();
      }
    },
    { threshold: 0.1 }
  );
  skillObserver.observe(skillBarsContainer);
}

/* ─── Stats Counter Animation ────────────────────────────────── */
function animateCounter(el) {
  const target   = parseFloat(el.getAttribute('data-target'));
  const suffix   = el.getAttribute('data-suffix') || '';
  const isFloat  = target % 1 !== 0;
  const duration = 1500;
  const start    = performance.now();

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = target * eased;
    el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = (isFloat ? target.toFixed(1) : target) + suffix;
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-count[data-target]').forEach(el => counterObserver.observe(el));

/* ─── Hero Orb Mouse Tracking ────────────────────────────────── */
const heroOrb = document.getElementById('heroOrb');
if (heroOrb) {
  document.addEventListener('mousemove', e => {
    heroOrb.style.left = e.clientX + 'px';
    heroOrb.style.top  = e.clientY + 'px';
  }, { passive: true });
}

/* ─── 3D Card Tilt ───────────────────────────────────────────── */
function addTilt(selector) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5);
      const y = ((e.clientY - rect.top)  / rect.height - 0.5);
      card.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

addTilt('.innings-card');
addTilt('.score-card');
addTilt('.contact-card');

/* ─── Button Ripple Effect ───────────────────────────────────── */
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', e => {
    const rect   = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top  = (e.clientY - rect.top)  + 'px';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});
