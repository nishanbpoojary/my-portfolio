/* ─── Contact Form ───────────────────────────────────────────── */

// ── EmailJS config ────────────────────────────────────────────
// Sign up free at https://emailjs.com → Services → Add Service (Gmail/Outlook)
// Then: Email Templates → Create Template → paste in the template below
// Replace these three values with your own from the EmailJS dashboard:
const EMAILJS_PUBLIC_KEY  = 'aNuoWWP5aLrS_-qjm';
const EMAILJS_SERVICE_ID  = 'service_5n1mz4j';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_j2y2hgv';  // e.g. 'template_xyz789'

/*
  ══════════════════════════════════════════════════════════════════
  EmailJS — Auto-Reply Template
  ══════════════════════════════════════════════════════════════════
  Dashboard: https://dashboard.emailjs.com/admin/templates
  → New Template → paste the fields below exactly as shown
  ──────────────────────────────────────────────────────────────────

  To email : {{to_email}}
  Subject  : Thank you for reaching out, {{to_name}} 🙌

  ── Body (HTML or Plain Text) ─────────────────────────────────────

  Hi {{to_name}},

  Thank you for reaching out — your message has landed safely in
  my inbox and I'll get back to you shortly.

  While you wait, feel free to take a look at my LinkedIn profile
  to get a sense of my experience, the projects I've worked on,
  and the kind of work I love doing:

  👉 linkedin.com/in/nishanbpoojary

  I look forward to connecting with you soon.

  Warm regards,
  Nishan B Poojary
  Frontend Developer & UI/UX Designer

  ──────────────────────────────────────────────────────────────────
  NOTE: In the EmailJS template settings, set:
    • "To Email"   → {{to_email}}   (dynamic — sends to the contact)
    • "From Name"  → Nishan B Poojary
    • "Reply-To"   → your own email so they can reply back to you
  ══════════════════════════════════════════════════════════════════
*/

// ── Initialise EmailJS once at startup (v4 API) ───────────────
if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY') {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
} else if (EMAILJS_PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
  console.warn('[EmailJS] Credentials not configured — auto-reply disabled. Fill in EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, and EMAILJS_TEMPLATE_ID in contact.js.');
}

// ── DOM refs ──────────────────────────────────────────────────
const form          = document.getElementById('contactForm');
const formStatus    = document.getElementById('formStatus');
const emailInput    = document.getElementById('email');
const replyToField  = document.getElementById('replyToField');
const projectFields = document.getElementById('projectFields');
const inquiryGroup  = document.getElementById('inquiryTypeGroup');

if (!form) throw new Error('contactForm not found');

// ── Sync email → replyto hidden field ────────────────────────
emailInput?.addEventListener('input', () => {
  if (replyToField) replyToField.value = emailInput.value.trim();
});

// ── Show/hide project fields based on inquiry type ────────────
inquiryGroup?.addEventListener('change', e => {
  const isProject = e.target.value === 'Project Inquiry';
  projectFields?.classList.toggle('visible', isProject);
});

// ── Form submit ───────────────────────────────────────────────
form.addEventListener('submit', e => {
  e.preventDefault();

  const name    = form.name.value.trim();
  const email   = emailInput.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    setStatus('Please fill in all fields.', 'error');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setStatus('Please enter a valid email address.', 'error');
    return;
  }

  replyToField.value = email;

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled    = true;
  btn.textContent = 'Sending...';

  const data = new FormData(form);

  // 1. Send submission to Web3Forms (notifies you)
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: data,
  })
    .then(res => res.json())
    .then(json => {
      if (json.success) {
        // 2. Fire auto-reply to sender via EmailJS
        sendAutoReply({ name, email, form });

        setStatus("Message sent! I\u2019ll get back to you soon. \uD83C\uDFCF", 'success');
        form.reset();
        projectFields.classList.remove('visible');
      } else {
        setStatus(json.message || 'Something went wrong. Please try again.', 'error');
      }
    })
    .catch(() => {
      setStatus('Network error. Please check your connection and try again.', 'error');
    })
    .finally(() => {
      btn.disabled    = false;
      btn.textContent = 'Bowl It Over \uD83D\uDFE2';
    });
});

// ── EmailJS auto-reply ────────────────────────────────────────
function sendAutoReply({ name, email, form }) {
  if (typeof emailjs === 'undefined') {
    console.error('[EmailJS] SDK not loaded — check the CDN script in index.html.');
    return;
  }
  if (EMAILJS_PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
    console.warn('[EmailJS] Credentials not configured — skipping auto-reply.');
    return;
  }

  const inquiryType   = form.inquiry_type?.value   || 'Not specified';
  const contactMethod = form.contact_method?.value || 'Not specified';

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    to_name       : name,
    to_email      : email,
    inquiry_type  : inquiryType,
    contact_method: contactMethod,
  }).then(() => {
    console.log('[EmailJS] Auto-reply sent to', email);
  }).catch(err => {
    console.error('[EmailJS] Auto-reply failed:', err);
  });
}

// ── Status helper ─────────────────────────────────────────────
function setStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.className   = 'form-status ' + type;
  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.className   = 'form-status';
  }, 5000);
}
