// ADAÉ — inner.js (shared by artists / gallery / contact pages)
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Silk strands cursor
const cv = $('#silk'), ctx = cv.getContext('2d');
const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
resize(); addEventListener('resize', resize);
let mx = innerWidth / 2, my = innerHeight / 2, t = 0;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
const strands = Array.from({ length: 7 }, (_, i) => ({ ease: .30 - i * .028, pts: Array.from({ length: 26 }, () => ({ x: mx, y: my })) }));
(function silk() {
  if (matchMedia('(hover: none)').matches) return;
  t += .03; ctx.clearRect(0, 0, cv.width, cv.height); ctx.lineCap = 'round';
  strands.forEach((s, i) => {
    const p = s.pts;
    p[0].x += (mx - p[0].x) * s.ease; p[0].y += (my - p[0].y) * s.ease;
    for (let j = 1; j < p.length; j++) {
      p[j].x += (p[j-1].x - p[j].x) * .42 + Math.sin(t * 2 + j * .45 + i) * .9;
      p[j].y += (p[j-1].y - p[j].y) * .42 + Math.cos(t * 2 + j * .45 + i) * .9;
    }
    ctx.beginPath(); ctx.moveTo(p[0].x, p[0].y);
    for (let j = 1; j < p.length - 1; j++) ctx.quadraticCurveTo(p[j].x, p[j].y, (p[j].x + p[j+1].x) / 2, (p[j].y + p[j+1].y) / 2);
    ctx.strokeStyle = `rgba(${214 - i*4},${69 + i*14},${111 + i*8},${.6 - i * .065})`;
    ctx.lineWidth = 1.6 - i * .15; ctx.stroke();
  });
  requestAnimationFrame(silk);
})();

// Mobile menu
const nav = $('#nav');
$('#burger').addEventListener('click', () => nav.classList.toggle('open'));
$$('#links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));

// Card 3D tilt + glare
$$('.tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--ry', ((x - .5) * 12).toFixed(2) + 'deg'); card.style.setProperty('--rx', ((.5 - y) * 12).toFixed(2) + 'deg');
    card.style.setProperty('--gx', x * 100 + '%'); card.style.setProperty('--gy', y * 100 + '%');
  });
  card.addEventListener('mouseleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
});

// Magnetic buttons
$$('.magnetic').forEach(b => {
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .25}px,${(e.clientY - r.top - r.height/2) * .35}px)`; });
  b.addEventListener('mouseleave', () => b.style.transform = '');
});