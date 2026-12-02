// ADAÉ — site.js (shared on every page): floating buttons, lipstick swipes, email helper
(function () {
  const C = window.ADAE || {};

  // ---- 1. Floating Book Now + WhatsApp ----
  const waLink = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Hi ADAÉ! I’d like to book an appointment.')}`;
  const fab = document.createElement('div');
  fab.className = 'fab';
  fab.innerHTML = `
    <a class="fab-book" href="index.html#book">
      <svg viewBox="0 0 64 64"><path d="M32 6c2 14 6 18 20 20-14 2-18 6-20 20-2-14-6-18-20-20 14-2 18-6 20-20z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>
      <span>Book Now</span>
    </a>
    <a class="fab-wa" href="${waLink}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-tip="Chat on WhatsApp">
      <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.6 7.5c-.4.6-.4 1.7.5 3.2 1 1.7 2.4 2.9 4 3.6 1 .4 1.9.2 2.3-.5l.2-.8-1.9-1-.8.7c-.8-.3-1.7-1.1-2.3-2l.6-.8-.9-2z" fill="#fff"/></svg>
    </a>`;
  document.body.appendChild(fab);
  const bookSec = document.getElementById('book');
  if (bookSec) new IntersectionObserver(es => fab.classList.toggle('hide-book', es[0].isIntersecting), { threshold: .25 }).observe(bookSec);

  // ---- 2. Lipstick swipe dividers: stroke draws as you scroll ----
  const swipes = [...document.querySelectorAll('.swipe')];
  function drawSwipes() {
    const vh = innerHeight;
    swipes.forEach(s => {
      const top = s.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh * .92 - top) / (vh * .5)));
      s.querySelectorAll('path').forEach(path => {
        path.style.strokeDashoffset = 1 - p;
        path.style.opacity = p > .005 ? 1 : 0;
      });
    });
  }
  if (swipes.length) { addEventListener('scroll', drawSwipes, { passive: true }); addEventListener('resize', drawSwipes); drawSwipes(); }

  // ---- 3. Email helper (Web3Forms). Without a key it runs in demo mode ----
  window.sendMail = async function (subject, fields) {
    if (!C.web3formsKey) return { ok: true, demo: true };
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: C.web3formsKey, subject, from_name: 'ADAÉ Website', botcheck: '', ...fields })
      });
      const data = await res.json();
      console.log('Web3Forms response:', res.status, data);
      return { ok: data.success === true, demo: false, message: data.message };
    } catch (err) {
      console.error('Web3Forms error:', err);
      return { ok: false, demo: false, message: String(err) };
    }
  };
})();