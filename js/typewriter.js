/* ─── Typewriter ─────────────────────────────────────────────── */
const roles = [
  'Frontend Developer',
  'React JS Specialist',
  '3D UI Engineer',
  'Shopify Developer',
  'UI/UX Implementer',
  'Code Craftsman',
];

let roleIndex = 0;
let charIndex  = 0;
let isDeleting = false;
const typedEl  = document.getElementById('typed-text');

function type() {
  const current = roles[roleIndex];

  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex--);
  } else {
    typedEl.textContent = current.slice(0, charIndex++);
  }

  let delay = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === current.length + 1) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    charIndex  = 0;
    roleIndex  = (roleIndex + 1) % roles.length;
    delay      = 400;
  }

  setTimeout(type, delay);
}

type();
