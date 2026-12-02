// ADAÉ — courses.js: filters, enroll pre-select, enquiry email
// Filters
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  $$('.cr').forEach(c => c.classList.toggle('hide', btn.dataset.f !== 'all' && c.dataset.cat !== btn.dataset.f));
}));

// "Enroll Now" pre-selects that course in the form
$$('[data-course]').forEach(a => a.addEventListener('click', () => {
  $('#enCourse').value = a.dataset.course; check();
}));

// Enquiry form -> email (demo mode if no key)
const send = $('#enSend'), note = $('#enNote');
function check() {
  send.disabled = !($('#enName').value.trim().length > 1 && /^\d{10}$/.test($('#enPhone').value) && $('#enCourse').value);
}
$('#enPhone').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); check(); });
['#enName', '#enCourse'].forEach(s => $(s).addEventListener('input', check));
send.disabled = true;

send.addEventListener('click', async () => {
  const name = $('#enName').value.trim(), phone = $('#enPhone').value, course = $('#enCourse').value, batch = $('#enBatch').value, msg = $('#enMsg').value.trim();
  send.disabled = true; note.classList.remove('ok'); note.textContent = 'Sending…';
  const r = await sendMail(`New course enquiry: ${course}`, {
    Name: name, Phone: phone, Course: course, Batch: batch,
    message: `${name} is interested in "${course}" (${batch}). Phone: ${phone}.${msg ? ' Note: ' + msg : ''}`
  });
  if (!r.ok) { note.textContent = `Couldn’t send (${r.message || 'unknown error'}). Please try again or WhatsApp us.`; send.disabled = false; return; }
  note.textContent = r.demo
    ? `Thank you, ${name.split(' ')[0]}! (Demo mode: email is not connected yet, so nothing was sent.)`
    : `Thank you, ${name.split(' ')[0]}! We’ll call you back within 24 hours.`;
  note.classList.add('ok');
  ['#enName', '#enPhone', '#enMsg'].forEach(s => $(s).value = ''); $('#enCourse').value = '';
});