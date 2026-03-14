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
      <div class="contact-card" onclick="window.open('https://www.linkedin.com/in/nishanbpoojary/','_blank')">
        <div class="contact-card-icon">&#128279;</div>
        <div class="contact-card-label">LinkedIn</div>
        <div class="contact-card-value">nishanbpoojary</div>
      </div>
      <div class="contact-card" onclick="window.location.href='tel:+919353626903'">
        <div class="contact-card-icon">&#128222;</div>
        <div class="contact-card-label">Phone</div>
        <div class="contact-card-value">+91 93536 26903</div>
      </div>
      <div class="contact-card" onclick="window.open('https://github.com/nishanbpoojary','_blank')">
        <div class="contact-card-icon">&#9000;</div>
        <div class="contact-card-label">GitHub</div>
        <div class="contact-card-value">nishanbpoojary</div>
      </div>
    </div>

    <!-- Contact form -->
    <form id="contactForm" class="contact-form" novalidate>
      <!-- Web3Forms config -->
      <input type="hidden" name="access_key" value="b7d8b2a2-d832-470b-a430-4b14b239544b" />
      <input type="hidden" name="subject" value="New message from DEV.XI Portfolio" />
      <input type="hidden" name="from_name" value="DEV.XI Portfolio" />
      <input type="hidden" name="replyto" id="replyToField" value="" />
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

      <!-- ── Quick Context ──────────────────────────────────── -->
      <div class="form-context-section">
        <p class="form-context-label">// QUICK CONTEXT <span>— helps me prepare before I reply</span></p>

        <!-- Inquiry type -->
        <div class="form-group">
          <label>Purpose</label>
          <div class="form-radio-group" id="inquiryTypeGroup">
            <label class="radio-option">
              <input type="radio" name="inquiry_type" value="Project Inquiry" />
              <span>Project</span>
            </label>
            <label class="radio-option">
              <input type="radio" name="inquiry_type" value="Job Opportunity" />
              <span>Job Opportunity</span>
            </label>
            <label class="radio-option">
              <input type="radio" name="inquiry_type" value="Networking" />
              <span>Networking</span>
            </label>
          </div>
        </div>

        <!-- Preferred contact method -->
        <div class="form-group">
          <label>Preferred Contact</label>
          <div class="form-radio-group">
            <label class="radio-option">
              <input type="radio" name="contact_method" value="Email" />
              <span>Email</span>
            </label>
            <label class="radio-option">
              <input type="radio" name="contact_method" value="WhatsApp" />
              <span>WhatsApp</span>
            </label>
            <label class="radio-option">
              <input type="radio" name="contact_method" value="LinkedIn" />
              <span>LinkedIn</span>
            </label>
          </div>
        </div>

        <!-- Project-specific fields — revealed when "Project" is selected -->
        <div class="project-fields" id="projectFields">
          <div class="form-row">
            <div class="form-group">
              <label>Budget Range</label>
              <select name="budget" class="form-select">
                <option value="">Select range</option>
                <option>Under $500</option>
                <option>$500 – $2,000</option>
                <option>$2,000 – $5,000</option>
                <option>$5,000+</option>
                <option>Let's discuss on a call</option>
              </select>
            </div>
            <div class="form-group">
              <label>Timeline</label>
              <select name="timeline" class="form-select">
                <option value="">Select timeline</option>
                <option>ASAP</option>
                <option>Within 1 month</option>
                <option>1 – 3 months</option>
                <option>3+ months</option>
                <option>Flexible</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Project Brief URL <span class="label-optional">(optional — Notion, Figma, Drive…)</span></label>
            <input type="url" name="brief_url" placeholder="https://notion.so/your-brief" />
          </div>
        </div>

        <!-- Discovery source -->
        <div class="form-group">
          <label>How did you find my portfolio?</label>
          <select name="portfolio_source" class="form-select">
            <option value="">Select one</option>
            <option>Google Search</option>
            <option>LinkedIn</option>
            <option>GitHub</option>
            <option>Twitter / X</option>
            <option>Referral</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <!-- ── /Quick Context ─────────────────────────────────── -->

      <button type="submit" class="btn btn-primary btn-full">Bowl It Over &#127994;</button>
      <p class="form-status" id="formStatus"></p>
    </form>
  </div>
</section>
`;
