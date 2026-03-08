export default `
<nav id="navbar">
  <div class="nav-inner">
    <a href="#hero" class="logo">
      <span class="logo-ball">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="15" fill="#C1272D" stroke="#8B0000" stroke-width="1"/>
          <path d="M 8 8 Q 16 16 8 24" fill="none" stroke="#FDF5E6" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
          <path d="M 24 8 Q 16 16 24 24" fill="none" stroke="#FDF5E6" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
          <line x1="6"  y1="10" x2="10" y2="9"  stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="5"  y1="14" x2="9"  y2="14" stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="5"  y1="18" x2="9"  y2="18" stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="6"  y1="22" x2="10" y2="23" stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="22" y1="10" x2="26" y2="9"  stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="23" y1="14" x2="27" y2="14" stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="23" y1="18" x2="27" y2="18" stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
          <line x1="22" y1="22" x2="26" y2="23" stroke="#FDF5E6" stroke-width="1.2" opacity="0.8"/>
        </svg>
      </span>
      <span class="logo-text">NISHAN<span>.DEV</span></span>
    </a>
    <ul class="nav-links">
      <li><a href="#about">Pavilion</a></li>
      <li><a href="#skills">Arsenal</a></li>
      <li><a href="#innings">Innings</a></li>
      <li><a href="#contact">Crease</a></li>
    </ul>
    <div class="nav-right">
      <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z"/>
        </svg>
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      </button>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
  <ul class="mobile-menu" id="mobileMenu">
    <li><a href="#about" class="mobile-link">Pavilion</a></li>
    <li><a href="#skills" class="mobile-link">Arsenal</a></li>
    <li><a href="#innings" class="mobile-link">Innings</a></li>
    <li><a href="#contact" class="mobile-link">Crease</a></li>
  </ul>
</nav>
`;
