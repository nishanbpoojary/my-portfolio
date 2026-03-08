export default `
<section id="hero">

  <!-- Background layers -->
  <div class="hero-grid-bg"></div>
  <div class="hero-radial-glow" id="heroRadialGlow"></div>
  <div class="hero-floodlight hero-floodlight-left"></div>
  <div class="hero-floodlight hero-floodlight-right"></div>
  <div class="hero-pitch-strip"></div>
  <div class="hero-scanline"></div>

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

    <!-- RIGHT: Cricket Scene -->
    <div class="hero-right">
      <div class="hero-scene">

        <!-- Ground glow -->
        <div class="hero-scene-ground"></div>

        <!-- Wagon Wheel (centered) -->
        <div class="hero-wagon-outer">
          <div class="hero-wagon-ring hero-wagon-ring-1"></div>
          <div class="hero-wagon-ring hero-wagon-ring-2"></div>
          <div id="wagonWheelWrap" class="hero-wagon-svg"></div>
        </div>

        <!-- Cricket Bat -->
        <div class="hero-prop-bat" aria-hidden="true">
          <div class="hero-prop-bat-inner">
            <svg viewBox="0 0 56 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Handle -->
              <rect x="20" y="0" width="16" height="56" rx="8" fill="#1A0A02"/>
              <rect x="20" y="4"  width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="10" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="16" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="22" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="28" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="34" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="40" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <rect x="20" y="46" width="16" height="3" rx="1" fill="#D4A017" opacity="0.55"/>
              <!-- Blade -->
              <path d="M 20 54 Q 5 62 4 74 L 4 178 Q 4 194 28 196 Q 52 194 52 178 L 52 74 Q 51 62 36 54 Z" fill="#7A4020"/>
              <path d="M 22 57 Q 9 65 8 76 L 8 176 Q 8 190 28 192 Q 48 190 48 176 L 48 76 Q 47 65 34 57 Z" fill="#9A5528"/>
              <!-- Ridge -->
              <path d="M 28 60 L 28 188" stroke="#7A4020" stroke-width="4" opacity="0.35"/>
              <!-- Highlight -->
              <path d="M 14 78 Q 11 100 12 162" stroke="rgba(255,255,255,0.06)" stroke-width="4" fill="none"/>
              <!-- Brand -->
              <rect x="17" y="116" width="22" height="1.5" fill="#D4A017" opacity="0.4"/>
              <rect x="15" y="123" width="26" height="1" fill="#D4A017" opacity="0.22"/>
              <!-- Toe -->
              <ellipse cx="28" cy="191" rx="20" ry="6" fill="#7A4020"/>
            </svg>
          </div>
        </div>

        <!-- Cricket Ball -->
        <div class="hero-prop-ball" aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bGrad" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stop-color="#E8404A"/>
                <stop offset="55%" stop-color="#C1272D"/>
                <stop offset="100%" stop-color="#7A0A10"/>
              </radialGradient>
              <radialGradient id="bShine" cx="35%" cy="30%" r="40%">
                <stop offset="0%" stop-color="rgba(255,255,255,0.18)"/>
                <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
              </radialGradient>
            </defs>
            <circle cx="40" cy="40" r="36" fill="url(#bGrad)"/>
            <path d="M 10 36 Q 28 20 50 30 Q 63 36 70 32" stroke="#FDF5E6" stroke-width="2" fill="none" opacity="0.75"/>
            <path d="M 10 40 Q 28 24 50 34 Q 63 40 70 36" stroke="#FDF5E6" stroke-width="1.2" fill="none" opacity="0.4"/>
            <path d="M 10 44 Q 28 60 50 50 Q 63 44 70 48" stroke="#FDF5E6" stroke-width="2" fill="none" opacity="0.75"/>
            <path d="M 10 48 Q 28 64 50 54 Q 63 48 70 52" stroke="#FDF5E6" stroke-width="1.2" fill="none" opacity="0.4"/>
            <circle cx="40" cy="40" r="36" fill="url(#bShine)"/>
          </svg>
        </div>

        <!-- Stumps -->
        <div class="hero-prop-stumps" aria-hidden="true">
          <svg viewBox="0 0 90 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="45" cy="182" rx="42" ry="7" fill="#C1272D" opacity="0.1"/>
            <!-- Stump 1 -->
            <rect x="12" y="42" width="8" height="136" rx="2" fill="#7A4525"/>
            <rect x="12" y="42" width="3" height="136" rx="1" fill="rgba(255,255,255,0.07)"/>
            <!-- Stump 2 -->
            <rect x="41" y="42" width="8" height="136" rx="2" fill="#8B5430"/>
            <rect x="41" y="42" width="3" height="136" rx="1" fill="rgba(255,255,255,0.07)"/>
            <!-- Stump 3 -->
            <rect x="70" y="42" width="8" height="136" rx="2" fill="#7A4525"/>
            <rect x="70" y="42" width="3" height="136" rx="1" fill="rgba(255,255,255,0.07)"/>
            <!-- Caps -->
            <rect x="9"  y="37" width="14" height="7" fill="#D4A017" rx="2"/>
            <rect x="38" y="37" width="14" height="7" fill="#D4A017" rx="2"/>
            <rect x="67" y="37" width="14" height="7" fill="#D4A017" rx="2"/>
            <!-- Static bail 1 -->
            <rect x="9" y="28" width="33" height="9" fill="#D4A017" rx="3" opacity="0.95">
              <animate attributeName="opacity" values="0.95;0" dur="0.01s" begin="3s" fill="freeze"/>
            </rect>
            <!-- Static bail 2 -->
            <rect x="48" y="28" width="33" height="9" fill="#D4A017" rx="3" opacity="0.95">
              <animate attributeName="opacity" values="0.95;0" dur="0.01s" begin="3.12s" fill="freeze"/>
            </rect>
            <!-- Flying bail 1 -->
            <g>
              <animateTransform attributeName="transform" type="translate" values="0,0;-30,-62;-54,-34" dur="0.9s" begin="3s" fill="freeze"/>
              <animateTransform attributeName="transform" type="rotate"    values="0,25,32;140,25,32"  dur="0.9s" begin="3s" fill="freeze" additive="sum"/>
              <rect x="9" y="28" width="33" height="9" fill="#D4A017" rx="3" opacity="0">
                <animate attributeName="opacity" values="0;1" dur="0.01s" begin="3s" fill="freeze"/>
              </rect>
            </g>
            <!-- Flying bail 2 -->
            <g>
              <animateTransform attributeName="transform" type="translate" values="0,0;26,-68;48,-38"   dur="1s" begin="3.12s" fill="freeze"/>
              <animateTransform attributeName="transform" type="rotate"    values="0,64,32;-115,64,32" dur="1s" begin="3.12s" fill="freeze" additive="sum"/>
              <rect x="48" y="28" width="33" height="9" fill="#D4A017" rx="3" opacity="0">
                <animate attributeName="opacity" values="0;1" dur="0.01s" begin="3.12s" fill="freeze"/>
              </rect>
            </g>
            <!-- Impact flash -->
            <circle cx="45" cy="60" r="0" fill="#E63946" opacity="0">
              <animate attributeName="r"       values="0;72;0"    dur="0.7s" begin="3s" fill="freeze"/>
              <animate attributeName="opacity" values="0;0.22;0"  dur="0.7s" begin="3s" fill="freeze"/>
            </circle>
          </svg>
        </div>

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
