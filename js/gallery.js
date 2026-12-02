// ADAÉ — gallery.js (Step 6): filters + reels + lightbox
const tiles = $$('.tile');
let list = [], idx = 0;

// ---- Reels: load + play only when visible (saves data & battery) ----
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) {
    if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
    v.muted = true; v.play().catch(() => {});
  } else v.pause();
}), { threshold: .55 });
$$('.tile video').forEach(v => {
  v.addEventListener('error', () => v.remove());   // file missing -> pink placeholder shows
  vio.observe(v);
});

// ---- Filters (tile can have many categories e.g. "hair reel") ----
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  tiles.forEach(t => t.classList.toggle('hide', btn.dataset.f !== 'all' && !t.dataset.cat.split(' ').includes(btn.dataset.f)));
}));

// ---- Lightbox ----
const lb = $('#lb'), stage = $('#lbStage'), cap = $('#lbCap');
function render() {
  const t = list[idx], v = $('video', t), img = $('img', t);
  stage.classList.toggle('vert', t.classList.contains('reel'));
  stage.style.background = (v || img) ? '' : getComputedStyle(t).backgroundImage;
  if (v) stage.innerHTML = `<video src="${v.dataset.src}" poster="${v.getAttribute('poster') || ''}" controls autoplay loop playsinline></video>`;
  else if (img) stage.innerHTML = `<img src="${img.src}" alt="">`;
  else stage.innerHTML = '✦';
  cap.innerHTML = `<small>${$('small', t).textContent}</small>${$('b', t).textContent}`;
}
const close = () => { lb.classList.remove('open'); stage.innerHTML = ''; };   // stops video sound
const step = d => { idx = (idx + d + list.length) % list.length; render(); };
tiles.forEach(t => t.addEventListener('click', () => {
  list = tiles.filter(x => !x.classList.contains('hide'));
  idx = list.indexOf(t); render(); lb.classList.add('open');
}));
$('#lbX').addEventListener('click', close);
$('#lbP').addEventListener('click', () => step(-1));
$('#lbN').addEventListener('click', () => step(1));
lb.addEventListener('click', e => { if (e.target === lb) close(); });
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});