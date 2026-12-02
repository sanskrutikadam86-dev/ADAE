// ADAÉ — main.js (Step 1)
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// 1. Beauty intro preloader (shows once per visit) -> reveal hero
const pre = $('#preloader');
let seen = false;
try { seen = !!sessionStorage.getItem('adaeSeen'); } catch (err) {}
const reveal = () => {
  pre.classList.add('done');
  document.body.classList.add('loaded');
  startTyper();
  try { sessionStorage.setItem('adaeSeen', '1'); } catch (err) {}
};
if (seen) {
  pre.style.display = 'none';
  setTimeout(() => { document.body.classList.add('loaded'); startTyper(); }, 80);
} else {
  const icons = $$('#preIcons span'), label = $('#preLabel');
  const words = ['Hair', 'Styling', 'Makeup', 'Skin', 'Nails'];
  const setLabel = txt => { label.textContent = txt; label.classList.remove('pop'); void label.offsetWidth; label.classList.add('pop'); };
  words.forEach((w, i) => setTimeout(() => {
    icons.forEach(x => x.classList.remove('active'));
    icons[i].classList.add('active'); setLabel(w);
  }, 1000 + i * 450));
  setTimeout(() => { icons.forEach(x => x.classList.remove('active')); setLabel('Welcome'); }, 3250);
  const minTime = new Promise(r => setTimeout(r, 3800));
  const pageLoaded = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r));
  Promise.all([minTime, pageLoaded]).then(reveal);
  $('#preSkip').addEventListener('click', reveal);
}

// 2. Silk strands cursor (hair-like flowing lines)
const cv = $('#silk'), ctx = cv.getContext('2d');
const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
resize(); addEventListener('resize', resize);
let mx = innerWidth / 2, my = innerHeight / 2, t = 0;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
const strands = Array.from({ length: 7 }, (_, i) => ({
  ease: .30 - i * .028,
  pts: Array.from({ length: 26 }, () => ({ x: mx, y: my }))
}));
(function silk() {
  if (matchMedia('(hover: none)').matches) return;
  t += .03;
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.globalCompositeOperation = 'source-over';
  ctx.lineCap = 'round';
  strands.forEach((s, i) => {
    const p = s.pts;
    p[0].x += (mx - p[0].x) * s.ease;
    p[0].y += (my - p[0].y) * s.ease;
    for (let j = 1; j < p.length; j++) {
      p[j].x += (p[j-1].x - p[j].x) * .42 + Math.sin(t * 2 + j * .45 + i) * .9;
      p[j].y += (p[j-1].y - p[j].y) * .42 + Math.cos(t * 2 + j * .45 + i) * .9;
    }
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    for (let j = 1; j < p.length - 1; j++) {
      ctx.quadraticCurveTo(p[j].x, p[j].y, (p[j].x + p[j+1].x) / 2, (p[j].y + p[j+1].y) / 2);
    }
    ctx.strokeStyle = `rgba(${214 - i*4},${69 + i*14},${111 + i*8},${.6 - i * .065})`;
    ctx.lineWidth = 1.6 - i * .15;
    ctx.stroke();
  });
  requestAnimationFrame(silk);
})();

// 3. Sticky nav
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });

// 4. Hero parallax (floating tools + arch)
const hero = $('.hero');
hero.addEventListener('mousemove', e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
  hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
});
$$('.float').forEach(el => el.style.setProperty('--dx', el.dataset.d));

// 5. Twinkling stars
const stars = $('#stars');
for (let i = 0; i < 40; i++) {
  const s = document.createElement('i');
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s;animation-duration:${3+Math.random()*3}s`;
  stars.appendChild(s);
}

// 6. Magnetic buttons
$$('.magnetic').forEach(b => {
  b.addEventListener('mousemove', e => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .25}px,${(e.clientY - r.top - r.height/2) * .35}px)`;
  });
  b.addEventListener('mouseleave', () => b.style.transform = '');
});


// ===== STEP 2 : Services =====
// 7. Scroll reveal (.rv -> .in)
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('.rv').forEach(el => io.observe(el));

// 8. 3D tilt + moving glare on cards
$$('.tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--ry', ((x - .5) * 12).toFixed(2) + 'deg');
    card.style.setProperty('--rx', ((.5 - y) * 12).toFixed(2) + 'deg');
    card.style.setProperty('--gx', (x * 100) + '%');
    card.style.setProperty('--gy', (y * 100) + '%');
  });
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
  });
});


// ===== STEP 3 : Find Your Look quiz =====
const LOOKS = {
  soft:    { name: 'The Dewy Muse',    desc: 'Fresh, luminous and effortless. Skin that glows from within, soft waves and a barely-there flush.', chips: ['Hydra Glow Facial', 'Soft Wave Blow-dry', 'Nude Makeup'] },
  bold:    { name: 'The Night Siren',  desc: 'Confident, dramatic and impossible to miss. Smoky eyes, rich colour and curls with serious volume.', chips: ['HD Makeup', 'Balayage & Curls', 'Statement Gel Nails'] },
  classic: { name: 'The Timeless Rose', desc: 'Polished, graceful and always in style. Sleek silky hair, a rosy classic face and a French manicure.', chips: ['Keratin Silk Finish', 'Classic Rose Makeup', 'French Manicure'] },
  playful: { name: 'The Pink Pop',     desc: 'Fun, trendy and full of personality. Colour pops, glitter touches and playful nail art.', chips: ['Colour Highlights', 'Glitter Eye Look', 'Nail Art'] },
  wedding: { name: 'The Bridal Muse',  desc: 'Your big day deserves a look that photographs beautifully and lasts all night, from first look to last dance.', chips: ['Bridal Glow Makeup', 'Bridal Hairstyle', 'Pre-Bridal Facial'] }
};
const FOCUS = {
  hair:   'We’ll start with your hair, the frame of the whole look.',
  makeup: 'We’ll start at the makeup chair and build from there.',
  skin:   'We’ll start with your skin, because great makeup begins with a great canvas.',
  all:    'A full makeover: hair, makeup, skin and nails, all in one visit.'
};
const quiz = $('#quiz'), qSteps = $$('.q-step', quiz), answers = [];
let cur = 0;

function showStep(i) {
  qSteps.forEach((s, k) => s.classList.toggle('active', k === i));
  $('#q-count').textContent = `Question ${i + 1} of 3`;
  $('#q-fill').style.width = (i / 3 * 100) + '%';
}
function showResult() {
  const [occasion, vibe, focus] = answers;
  const look = LOOKS[occasion === 'wedding' ? 'wedding' : vibe];
  $('#r-name').textContent = look.name;
  $('#r-desc').textContent = look.desc;
  $('#r-chips').innerHTML = look.chips.map(c => `<span>${c}</span>`).join('');
  $('#r-focus').textContent = FOCUS[focus];
  $('#q-fill').style.width = '100%';
  quiz.classList.add('done');
  for (let i = 0; i < 18; i++) {           // sparkle burst
    const s = document.createElement('span');
    s.className = 'spark'; s.textContent = '✦';
    const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 150;
    s.style.setProperty('--dx', Math.cos(a) * d + 'px');
    s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    s.style.fontSize = (.6 + Math.random() * 1.1) + 'rem';
    quiz.appendChild(s); setTimeout(() => s.remove(), 1400);
  }
}
qSteps.forEach((step, idx) => {
  $$('button', step).forEach(btn => btn.addEventListener('click', () => {
    if (idx !== cur) return;
    $$('button', step).forEach(b => b.classList.remove('picked'));
    btn.classList.add('picked');
    answers[idx] = btn.dataset.v;
    setTimeout(() => { cur++; cur < 3 ? showStep(cur) : showResult(); }, 380);
  }));
});
$('#retake').addEventListener('click', () => {
  quiz.classList.remove('done'); answers.length = 0; cur = 0;
  $$('.opts button', quiz).forEach(b => b.classList.remove('picked'));
  showStep(0);
});


// ===== STEP 4 : Booking (demo) =====
const bk = { service: null, date: null, time: null };
const SLOTS = ['10:00 AM','11:00 AM','12:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM','07:00 PM'];
const bkCard = $('#bkCard'), bkDates = $('#bkDates'), bkSlots = $('#bkSlots'), bkBtn = $('#bkConfirm');
const fmt = (d, o) => d.toLocaleDateString('en-IN', o);

// services
$$('#bkServices button').forEach(b => b.addEventListener('click', () => {
  $$('#bkServices button').forEach(x => x.classList.remove('sel'));
  b.classList.add('sel'); bk.service = b.textContent; bkUpdate();
}));

// next 7 days
for (let i = 0; i < 7; i++) {
  const d = new Date(); d.setDate(d.getDate() + i);
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'dp';
  el.innerHTML = `<small>${i === 0 ? 'Today' : fmt(d, { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${fmt(d, { month: 'short' })}</small>`;
  el.addEventListener('click', () => {
    $$('.dp').forEach(x => x.classList.remove('sel'));
    el.classList.add('sel'); bk.date = fmt(d, { weekday: 'short', day: 'numeric', month: 'short' });
    bk.time = null; drawSlots(d.getDate()); bkUpdate();
  });
  bkDates.appendChild(el);
}

// time slots (some randomly "booked" for realism, stable per date)
function drawSlots(day) {
  bkSlots.innerHTML = '';
  SLOTS.forEach((t, i) => {
    const s = document.createElement('button');
    s.type = 'button'; s.className = 'slot'; s.textContent = t;
    s.disabled = (day * 7 + i * 13) % 5 === 0;
    s.addEventListener('click', () => {
      $$('.slot').forEach(x => x.classList.remove('sel'));
      s.classList.add('sel'); bk.time = t; bkUpdate();
    });
    bkSlots.appendChild(s);
  });
}
bkSlots.innerHTML = '<p style="font-size:.85rem;opacity:.6;grid-column:1/-1">Pick a date first to see available times.</p>';

function bkUpdate() {
  const name = $('#bkName').value.trim(), phone = $('#bkPhone').value.trim();
  const ready = bk.service && bk.date && bk.time && name.length > 1 && /^\d{10}$/.test(phone);
  bkBtn.disabled = !ready;
  $('#bkSummary').textContent = (bk.service || bk.date || bk.time)
    ? [bk.service, bk.date, bk.time].filter(Boolean).join('  ·  ')
    : 'Select a service, date and time to continue.';
}
$('#bkName').addEventListener('input', bkUpdate);
$('#bkPhone').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); bkUpdate(); });

bkBtn.addEventListener('click', async () => {
  const name = $('#bkName').value.trim(), phone = $('#bkPhone').value.trim();
  const label = $('span', bkBtn);
  bkBtn.disabled = true; label.textContent = 'Sending…';
  const cc = (window.ADAE && window.ADAE.countryCode) || '91';
  const r = await sendMail(`New booking: ${bk.service} · ${bk.date} · ${bk.time}`, {
    Name: name, Phone: phone, Service: bk.service, Date: bk.date, Time: bk.time,
    WhatsApp: `+${cc} ${phone}`,
    message: `${name} wants to book ${bk.service} on ${bk.date} at ${bk.time}. Phone: ${phone}`
  });
  label.textContent = 'Confirm Booking';
  if (!r.ok) {
    $('#bkSummary').textContent = `Couldn’t send your booking (${r.message || 'unknown error'}). Please try again or message us on WhatsApp.`;
    bkBtn.disabled = false; return;
  }
  $('#sName').textContent = name.split(' ')[0];
  $('#sDetail').textContent = `${bk.service} on ${bk.date} at ${bk.time}.`;
  $('#bkSuccess .demo').textContent = r.demo
    ? 'Demo mode: email is not connected yet, so nothing was sent.'
    : 'We’ve received your request and will confirm on your phone shortly.';
  bkCard.classList.add('done');
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.className = 'spark'; s.textContent = '✦';
    const a = Math.random() * Math.PI * 2, d = 100 + Math.random() * 160;
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    s.style.fontSize = (.7 + Math.random() * 1.1) + 'rem';
    bkCard.appendChild(s); setTimeout(() => s.remove(), 1400);
  }
});
$('#bkAgain').addEventListener('click', () => {
  bkCard.classList.remove('done');
  bk.service = bk.date = bk.time = null;
  $$('.bk-chips button,.dp').forEach(x => x.classList.remove('sel'));
  $('#bkName').value = ''; $('#bkPhone').value = '';
  bkSlots.innerHTML = '<p style="font-size:.85rem;opacity:.6;grid-column:1/-1">Pick a date first to see available times.</p>';
  bkUpdate();
});


// ===== Mobile menu (index) =====
$('#burger').addEventListener('click', () => nav.classList.toggle('open'));
$$('#links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));


// ===== Hero typing line =====
let typerOn = false;
function startTyper() {
  if (typerOn) return; typerOn = true;
  const el = $('#typed');
  const words = ['Your hair, redefined.', 'Your makeup, flawless.', 'Your skin, glowing.', 'Your nails, art.', 'Your bridal day, unforgettable.'];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let d = del ? 35 : 75;
    if (!del && c === word.length) { del = true; d = 1500; }
    else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 350; }
    setTimeout(tick, d);
  })();
}