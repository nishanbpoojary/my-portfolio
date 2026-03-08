/* ─── Entry Point ────────────────────────────────────────────── */
// favicon & loader have no DOM dependency — static imports are fine
import './favicon.js';
import { initLoader, dismissLoader } from './loader.js';
import { loadComponents } from './components.js';

// 1. Start loader animations
initLoader();

// 2. Inject all HTML components into #app (synchronous)
loadComponents();

// 3. Dynamically import UI modules AFTER the DOM is populated
//    Dynamic imports are async so they execute after this sync block finishes
const minDelay = new Promise(res => setTimeout(res, 2000));

Promise.all([
  import('./theme.js'),
  import('./typewriter.js'),
  import('./nav.js'),
  import('./scroll.js'),
  import('./contact.js'),
  import('./hero-effects.js'),
  minDelay,
]).then(() => dismissLoader());
