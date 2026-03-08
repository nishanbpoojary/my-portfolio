/* ─── Contact Form ───────────────────────────────────────────── */
const form       = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();

  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    setStatus('Please fill in all fields.', 'error');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setStatus('Please enter a valid email address.', 'error');
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled      = true;
  btn.textContent   = 'Sending...';

  const data = new FormData(form);

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: data,
  })
    .then(res => res.json())
    .then(json => {
      if (json.success) {
        setStatus("Message sent! I\u2019ll get back to you soon. \uD83C\uDFCF", 'success');
        form.reset();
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

function setStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.className   = 'form-status ' + type;
  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.className   = 'form-status';
  }, 5000);
}
