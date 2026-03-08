export default `
<section id="contact">
  <div class="section-inner">
    <div class="section-tag">&#128233; New Innings</div>
    <h2 class="section-title">Step to the <span>Crease</span></h2>
    <p class="contact-sub">
      Got a project that needs a boundary-hitting frontend? Or just want to talk cricket-quality code?
      Let's build something extraordinary together.
    </p>

    <!-- Info cards -->
    <div class="contact-cards">
      <div class="contact-card" onclick="window.location.href='mailto:nishanbpoojary3@gmail.com'">
        <div class="contact-card-icon">&#9993;</div>
        <div class="contact-card-label">Email</div>
        <div class="contact-card-value">nishanbpoojary3@gmail.com</div>
      </div>
      <div class="contact-card" onclick="window.open('https://www.linkedin.com/in/nishan-b-poojary','_blank')">
        <div class="contact-card-icon">&#128279;</div>
        <div class="contact-card-label">LinkedIn</div>
        <div class="contact-card-value">nishan-b-poojary</div>
      </div>
      <div class="contact-card" onclick="window.location.href='tel:+919353626903'">
        <div class="contact-card-icon">&#128222;</div>
        <div class="contact-card-label">Phone</div>
        <div class="contact-card-value">+91 93536 26903</div>
      </div>
      <div class="contact-card" onclick="window.open('https://github.com/nishan-b-poojary','_blank')">
        <div class="contact-card-icon">&#9000;</div>
        <div class="contact-card-label">GitHub</div>
        <div class="contact-card-value">nishan-b-poojary</div>
      </div>
    </div>

    <!-- Contact form -->
    <form id="contactForm" class="contact-form" novalidate>
      <!-- Web3Forms access key -->
      <input type="hidden" name="access_key" value="b7d8b2a2-d832-470b-a430-4b14b239544b" />
      <input type="hidden" name="subject" value="New message from DEV.XI Portfolio" />
      <input type="hidden" name="from_name" value="DEV.XI Portfolio" />
      <!-- Honeypot spam prevention -->
      <input type="checkbox" name="botcheck" style="display:none" />

      <div class="form-row">
        <div class="form-group">
          <label for="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" required />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />
        </div>
      </div>
      <div class="form-group">
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5" placeholder="Tell me about your project or opportunity..." required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-full">Bowl It Over &#127994;</button>
      <p class="form-status" id="formStatus"></p>
    </form>
  </div>
</section>
`;
