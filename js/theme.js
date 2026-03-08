/* ─── Cricket Theme Toggle ───────────────────────────────────── */
const DARK  = 'dark';
const LIGHT = 'light';
const btn   = document.getElementById('themeToggle');
const root  = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('cricket-theme', theme);
  if (btn) {
    btn.setAttribute('aria-label',
      theme === DARK ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

// Apply saved theme (defaults to dark)
const saved = localStorage.getItem('cricket-theme') || DARK;
applyTheme(saved);

btn?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') || DARK;
  applyTheme(current === DARK ? LIGHT : DARK);
});
