// ADAÉ — contact.js (Step 7): testimonials carousel + demo form
const slides = $$('.tm-slide'), dots = $$('#tmDots button');
let cur = 0, timer;
function go(i) {
  cur = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('on', k === cur));
  dots.forEach((d, k) => d.classList.toggle('on', k === cur));
}
const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5500); };
dots.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); }));
auto();

// Demo contact form
const send = $('#ctSend'), note = $('#ctNote');
const check = () => { send.disabled = !($('#ctName').value.trim().length > 1 && /^\d{10}$/.test($('#ctPhone').value) && $('#ctMsg').value.trim().length > 4); };
$('#ctPhone').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); check(); });
['#ctName', '#ctMsg'].forEach(s => $(s).addEventListener('input', check));
send.disabled = true;
send.addEventListener('click', async () => {
  const name = $('#ctName').value.trim(), phone = $('#ctPhone').value, topic = $('#ctTopic').value, msg = $('#ctMsg').value.trim();
  send.disabled = true; note.classList.remove('ok'); note.textContent = 'Sending…';
  const r = await sendMail(`Website enquiry: ${topic}`, { Name: name, Phone: phone, Topic: topic, message: msg });
  if (!r.ok) { note.textContent = `Couldn’t send (${r.message || 'unknown error'}). Please try again or WhatsApp us.`; send.disabled = false; return; }
  note.textContent = r.demo
    ? `Thank you, ${name.split(' ')[0]}! (Demo mode: email is not connected yet, so nothing was sent.)`
    : `Thank you, ${name.split(' ')[0]}! We’ve received your message and will get back to you soon.`;
  note.classList.add('ok');
  ['#ctName', '#ctPhone', '#ctMsg'].forEach(s => $(s).value = '');
});