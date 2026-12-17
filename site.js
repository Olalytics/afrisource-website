/* Afrisource Data Systems Ltd — site script
   FEATURES: switch a module on (true) when it is ready to go live.
   While a flag is false, its menu item shows a "Soon" badge and links to
   its holding page. When you build the real page, replace that file and
   set the flag to true. */
const FEATURES = {
  spaceweather: false, // Space weather & GNSS data service
  insights: false,     // Insights / blog
  careers: false,      // Careers
  partners: false,     // Institutional partnerships
  portal: false        // Client portal (sign-in)
};

{
  // Feature flags: mark live modules
  document.querySelectorAll('[data-feature]').forEach(el => {
    if (FEATURES[el.dataset.feature]) el.classList.add('on');
  });

  // Mobile menu
  const btn = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a') && innerWidth <= 980) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Close the Products dropdown when clicking elsewhere or pressing Escape
  const dd = document.querySelectorAll('.nav details');
  document.addEventListener('click', e => dd.forEach(d => { if (!d.contains(e.target)) d.open = false; }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') dd.forEach(d => d.open = false); });

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact form: opens the visitor's email app with the message filled in.
  // To collect messages online later, point the form at a form service
  // (e.g. Formspree) and remove this handler.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(form);
      const subject = `${f.get('topic')} enquiry from ${f.get('name')}`;
      const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}${f.get('org') ? '\n' + f.get('org') : ''}`;
      location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const note = document.getElementById('form-note');
      if (note) note.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${form.dataset.to}.`;
    });
  }
}
