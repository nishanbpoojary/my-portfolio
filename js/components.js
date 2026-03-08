/* ─── Component Loader ───────────────────────────────────────── */
// Each section is a JS module that exports its HTML as a string.
// Add/remove imports here to include or exclude sections from the page.
import progressBar from './components/progress-bar.js';
import nav         from './components/nav.js';
import hero        from './components/hero.js';
import about       from './components/about.js';
import stats       from './components/stats.js';
import skills      from './components/skills.js';
import projects    from './components/projects.js';
import contact     from './components/contact.js';
import footer      from './components/footer.js';
import scrollTop   from './components/scroll-top.js';

const components = [
  progressBar,
  nav,
  hero,
  about,
  stats,
  skills,
  projects,
  contact,
  footer,
  scrollTop,
];

export function loadComponents() {
  document.getElementById('app').innerHTML = components.join('\n');
}
