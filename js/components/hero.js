export default `
<section id="hero">

  <!-- Background layers -->
  <div class="hero-grid-bg"></div>
  <div class="hero-radial-glow" id="heroRadialGlow"></div>
  <div class="hero-floodlight hero-floodlight-left"></div>
  <div class="hero-floodlight hero-floodlight-right"></div>
  <div class="hero-pitch-strip"></div>
  <div class="hero-scanline"></div>

  <!-- Ball trajectory arcs -->
  <svg class="hero-trajectories" viewBox="0 0 1440 900" preserveAspectRatio="none">
    <defs>
      <linearGradient id="traj1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#C1272D" stop-opacity="0"/>
        <stop offset="50%" stop-color="#C1272D" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#C1272D" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="traj2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#D4A017" stop-opacity="0"/>
        <stop offset="50%" stop-color="#D4A017" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#D4A017" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="traj3" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#2E7D32" stop-opacity="0"/>
        <stop offset="50%" stop-color="#2E7D32" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#2E7D32" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="M 100 800 Q 500 150 900 150" fill="none" stroke="url(#traj1)" stroke-width="1.5" stroke-dasharray="6 4" opacity="0">
      <animate attributeName="opacity" values="0;0.6;0" dur="4s" begin="3s" repeatCount="indefinite"/>
      <animate attributeName="stroke-dashoffset" values="0;-100" dur="3s" begin="3s" repeatCount="indefinite"/>
    </path>
    <path d="M 1400 700 Q 900 80 600 100" fill="none" stroke="url(#traj2)" stroke-width="1.5" stroke-dasharray="6 4" opacity="0">
      <animate attributeName="opacity" values="0;0.5;0" dur="4s" begin="7s" repeatCount="indefinite"/>
      <animate attributeName="stroke-dashoffset" values="0;-100" dur="3s" begin="7s" repeatCount="indefinite"/>
    </path>
    <path d="M 200 100 Q 700 500 1200 600" fill="none" stroke="url(#traj3)" stroke-width="1.5" stroke-dasharray="6 4" opacity="0">
      <animate attributeName="opacity" values="0;0.4;0" dur="4s" begin="11s" repeatCount="indefinite"/>
      <animate attributeName="stroke-dashoffset" values="0;-100" dur="3s" begin="11s" repeatCount="indefinite"/>
    </path>
  </svg>

  <!-- Stadium dust particles canvas -->
  <canvas id="heroCanvas" class="hero-canvas"></canvas>

  <!-- Main content -->
  <div class="hero-main section-inner">

    <!-- LEFT: Name & Info -->
    <div class="hero-left">

      <div class="hero-tag">
        <span class="hero-tag-dash"></span>
        &lt; OPENING BATSMAN /&gt;
      </div>

      <h1 class="hero-name-first">NISHAN B</h1>

      <div class="hero-name-last-wrap">
        <h1 class="hero-name-last">Poojary</h1>
        <span class="hero-name-underline"></span>
      </div>

      <div class="hero-role">
        <div class="hero-role-badge">
          <span class="hero-scoreboard-text" id="typed-text">Frontend Developer</span>
        </div>
        <span class="hero-cursor-bar"></span>
      </div>

      <p class="hero-description">
        I approach code like a test match — patient strategy, explosive execution,
        and interfaces that hit <span class="hero-highlight">boundaries</span> every
        single time. Every pixel placed with the precision of a cover drive.
      </p>

      <div class="hero-cta">
        <a href="#innings" class="hero-btn-primary">
          VIEW INNINGS
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        <a href="#contact" class="hero-btn-ghost">LET'S PLAY</a>
      </div>

      <div class="hero-stat-strip">
        <div class="hero-stat">
          <span class="hero-stat-bar"></span>
          <span class="hero-stat-val">10+</span>
          <span class="hero-stat-label">PROJECTS</span>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-bar"></span>
          <span class="hero-stat-val">2.5+</span>
          <span class="hero-stat-label">YEARS</span>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-bar"></span>
          <span class="hero-stat-val">BE</span>
          <span class="hero-stat-label">DEGREE</span>
        </div>
      </div>
    </div>

    <!-- RIGHT: Wagon Wheel + Stumps -->
    <div class="hero-right">
      <div class="hero-wagon-outer">
        <div class="hero-wagon-ring hero-wagon-ring-1"></div>
        <div class="hero-wagon-ring hero-wagon-ring-2"></div>
        <!-- Wagon wheel SVG injected by hero-effects.js -->
        <div id="wagonWheelWrap" class="hero-wagon-svg"></div>
      </div>

      <!-- Animated stumps (bails fly off) -->
      <div class="hero-animated-stumps">
        <svg width="80" height="160" viewBox="0 0 80 160" style="overflow:visible">
          <!-- Shadow -->
          <ellipse cx="40" cy="155" rx="35" ry="5" fill="#C1272D" opacity="0.07"/>
          <!-- 3 Stumps -->
          <rect x="17" y="35" width="6" height="120" fill="#6B3A1F" rx="2"/>
          <rect x="17" y="35" width="2" height="120" fill="rgba(255,255,255,0.06)" rx="1"/>
          <rect x="37" y="35" width="6" height="120" fill="#7A4525" rx="2"/>
          <rect x="37" y="35" width="2" height="120" fill="rgba(255,255,255,0.06)" rx="1"/>
          <rect x="57" y="35" width="6" height="120" fill="#6B3A1F" rx="2"/>
          <rect x="57" y="35" width="2" height="120" fill="rgba(255,255,255,0.06)" rx="1"/>
          <!-- Static bail 1 (disappears at 2.5s) -->
          <rect x="14" y="30" width="26" height="5" fill="#D4A017" rx="2" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0" dur="0.01s" begin="2.5s" fill="freeze"/>
          </rect>
          <!-- Static bail 2 (disappears at 2.6s) -->
          <rect x="40" y="30" width="26" height="5" fill="#D4A017" rx="2" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0" dur="0.01s" begin="2.6s" fill="freeze"/>
          </rect>
          <!-- Flying bail 1 -->
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0; -22,-44; -38,-24" dur="0.9s" begin="2.5s" fill="freeze"/>
            <animateTransform attributeName="transform" type="rotate"    values="0,20,32; 130,20,32" dur="0.9s" begin="2.5s" fill="freeze" additive="sum"/>
            <rect x="14" y="30" width="26" height="5" fill="#D4A017" rx="2" opacity="0">
              <animate attributeName="opacity" values="0;1" dur="0.01s" begin="2.5s" fill="freeze"/>
            </rect>
          </g>
          <!-- Flying bail 2 -->
          <g>
            <animateTransform attributeName="transform" type="translate" values="0,0; 18,-52; 33,-28" dur="1s" begin="2.6s" fill="freeze"/>
            <animateTransform attributeName="transform" type="rotate"    values="0,52,32; -100,52,32" dur="1s" begin="2.6s" fill="freeze" additive="sum"/>
            <rect x="40" y="30" width="26" height="5" fill="#D4A017" rx="2" opacity="0">
              <animate attributeName="opacity" values="0;1" dur="0.01s" begin="2.6s" fill="freeze"/>
            </rect>
          </g>
          <!-- Impact flash -->
          <circle cx="40" cy="50" r="0" fill="#E63946" opacity="0">
            <animate attributeName="r"       values="0;55;0"   dur="0.65s" begin="2.5s" fill="freeze"/>
            <animate attributeName="opacity" values="0;0.3;0"  dur="0.65s" begin="2.5s" fill="freeze"/>
          </circle>
        </svg>
      </div>
    </div>

  </div>

  <!-- Bottom crease line -->
  <div class="hero-bottom-crease"></div>

  <!-- Tech strip ticker -->
  <div class="hero-tech-strip">
    <span style="--i:0">REACT JS</span>
    <span style="--i:1">THREE.JS</span>
    <span style="--i:2">SHOPIFY</span>
    <span style="--i:3">NEXT.JS</span>
    <span style="--i:4">JAVASCRIPT</span>
  </div>

</section>
`;
