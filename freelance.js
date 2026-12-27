/* The address of the request form's back end (the Google Apps Script web app, ending in /exec). Empty: the form asks for an email instead. */
const FORM_URL = 'https://script.google.com/macros/s/AKfycbzjHUIC_mPn1MT_axSxozahut89M1DBu2zzRhRI3ftqXuoMyf51JN85EHUwXUJkDWHz/exec';
const MAIL = 'manuelsamuelmekhael@gmail.com', MAX = 25 * 1024 * 1024;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const move = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

/* One deck, two styles: both reels stay on the same slide */
const reels = $$('.f-reel'), N = reels[0].children.length, step = r => r.children[1].offsetLeft - r.children[0].offsetLeft;
let at = 0, hand = null;
function show(i, except) {
  at = Math.max(0, Math.min(N - 1, i));
  reels.forEach(r => { if (r !== except) r.scrollTo({ left: at * step(r), behavior: move }); });
  $('#duo-n').textContent = `${at + 1} / ${N}`;
  $('#duo-prev').disabled = !at; $('#duo-next').disabled = at === N - 1;
}
$('#duo-prev').onclick = () => { hand = null; show(at - 1); };
$('#duo-next').onclick = () => { hand = null; show(at + 1); };
reels.forEach(r => {
  /* Only the reel under the visitor's hand leads; the other one follows it */
  ['pointerdown', 'wheel', 'touchstart'].forEach(ev => r.addEventListener(ev, () => { hand = r; }, { passive: true }));
  r.addEventListener('scroll', () => { const i = Math.round(r.scrollLeft / step(r)); if (r === hand && i !== at) show(i, r); }, { passive: true });
  r.addEventListener('focusin', e => { const i = [...r.children].indexOf(e.target.closest('li')); if (i >= 0 && i !== at && e.target.matches(':focus-visible')) { hand = null; show(i); } });
});
addEventListener('resize', () => reels.forEach(r => r.scrollTo({ left: at * step(r), behavior: 'instant' })));
show(0);

/* Before and after */
const PAIRS = [
  ['raw1-3', 's6v2-3', 'Why sun protection matters · La Roche-Posay'],
  ['raw3-9', 's0-24', 'SYGMA 1 results · GSK'],
  ['raw2-15', 'new11-15', 'Campaign model · Miqyas']
];
const src = f => `freelance/${f}.webp`, cmp = $('#cmp');
let pair = 0;
cmp.addEventListener('input', e => cmp.style.setProperty('--x', e.target.value + '%'));
function setPair(i) {
  pair = i; const [raw, done, name] = PAIRS[i], [after, before] = $$('img', cmp);
  after.src = src(done); after.alt = name + ': the designed slide';
  before.src = src(raw); before.alt = name + ': the slide as it came in the content file';
  $('input', cmp).value = 50; cmp.style.setProperty('--x', '50%');
  $$('.f-tabs button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
$$('.f-tabs button').forEach((b, i) => b.onclick = () => setPair(i));
$('#both').onclick = () => zoomTo([[src(PAIRS[pair][0]), PAIRS[pair][2] + ' · Before'], [src(PAIRS[pair][1]), PAIRS[pair][2] + ' · After']], 0);

/* A slide at full size, with the others one step away */
const zoom = $('#zoom'), slides = $$('.sl').map(b => [$('img', b).getAttribute('src'), $('img', b).alt]);
let set = slides, z = 0;
function zoomTo(list, i) {
  set = list; z = (i + list.length) % list.length;
  const im = $('img', zoom); im.src = set[z][0]; im.alt = set[z][1]; $('p', zoom).textContent = set[z][1];
  $('span', zoom).textContent = `${z + 1} / ${set.length}`;
  if (!zoom.open) zoom.showModal();
}
$$('.sl').forEach((b, i) => b.onclick = () => zoomTo(slides, i));
$('#z-prev').onclick = () => zoomTo(set, z - 1);
$('#z-next').onclick = () => zoomTo(set, z + 1);
$('#z-shut').onclick = () => zoom.close();
$('img', zoom).onclick = () => zoom.close();
zoom.addEventListener('keydown', e => { if (e.key === 'ArrowRight') zoomTo(set, z + 1); if (e.key === 'ArrowLeft') zoomTo(set, z - 1); });

/* The menu on phones */
const menu = $('#menu');
$('#all').onclick = () => menu.showModal();
menu.addEventListener('click', e => { if (e.target.closest('a,.shut')) menu.close(); });

/* The floating button steps aside once the closing panel or the form is on screen; the dunes dim behind the reading */
const float = $('.float'), cta = $('.f-cta'), start = $('.f-say .btn');
function onScroll() {
  const top = cta.getBoundingClientRect().top, low = innerWidth < 900 ? .6 : 0;
  float.classList.toggle('away', top < innerHeight * .8 || start.getBoundingClientRect().bottom > 0);
  document.body.style.setProperty('--dim', scrollY < innerHeight * .5 ? low : top < innerHeight * .6 && $('#request').getBoundingClientRect().top > innerHeight * .5 ? low : .8);
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

/* ---------- the request form ---------- */
const form = $('#rq'), f = form.elements, msg = $('.f-msg'), prog = $('.prog'), send = $('.send button');
f.cc.onchange = () => { $('#cc-n').textContent = f.cc.selectedOptions[0].dataset.code; };
f.deadline.min = new Date().toLocaleDateString('en-CA');
function say(t, err) { msg.textContent = t; msg.classList.toggle('err', !!err); }
/* An error that ends by offering the email address */
function sayMail(before, after) { say(before + ' ', true); const a = document.createElement('a'); a.href = 'mailto:' + MAIL; a.textContent = MAIL; msg.append(a, after); }

let voice = null, rec = null;
const bRec = $('#v-rec'), bStop = $('#v-stop'), bDel = $('#v-del'), au = $('.voice audio'), vState = $('#v-state');
if (!(navigator.mediaDevices && window.MediaRecorder)) { bRec.disabled = true; vState.textContent = 'Voice notes are not available in this browser; please type your notes.'; }
bRec.onclick = async () => {
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { vState.textContent = 'The microphone was not allowed. You can type your notes instead.'; return; }
  const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported(t)), parts = [];
  rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    const mime = rec.mimeType || 'audio/webm';
    voice = new File(parts, 'voice-note.' + (/mp4/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : 'webm'), { type: mime });
    au.src = URL.createObjectURL(voice); au.hidden = bDel.hidden = bRec.hidden = false; bStop.hidden = true;
    vState.textContent = `Voice note ready (${Math.round(voice.size / 1024)} KB).`;
  };
  rec.start(); bRec.hidden = true; bStop.hidden = false; vState.textContent = 'Recording…';
};
bStop.onclick = () => { if (rec?.state === 'recording') rec.stop(); };
bDel.onclick = () => { voice = null; au.hidden = bDel.hidden = true; au.removeAttribute('src'); vState.textContent = ''; };

async function post(o) {
  /* Sent as plain text, so the browser asks Google's server nothing first */
  const j = await (await fetch(FORM_URL, { method: 'POST', body: JSON.stringify(o) })).json();
  if (!j.ok) throw new Error(j.error || 'Something went wrong.');
  return j;
}
const base64 = file => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(file); });

form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
form.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = (el, t) => { el.setAttribute('aria-invalid', 'true'); say(t, true); el.focus(); };
  const empty = ['name', 'email', 'whatsapp', 'brand', 'slides'].filter(n => !f[n].value.trim());
  if (empty.length) { empty.forEach(n => f[n].setAttribute('aria-invalid', 'true')); return bad(f[empty[0]], 'Please fill the fields marked *.'); }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) return bad(f.email, 'Please check the email address.');
  if (!(+f.slides.value >= 1)) return bad(f.slides, 'Please check the number of slides.');
  const files = ['content', 'template', 'logo', 'pack', 'other'].flatMap(kind => [...f[kind].files].map(file => ({ kind, file })));
  if (voice) files.push({ kind: 'voice', file: voice });
  const big = files.find(x => x.file.size > MAX);
  if (big) return say(big.file.name + ' is larger than 25 MB. Please send a smaller file, or share a link in the notes.', true);
  if (!FORM_URL) return sayMail('The form is being connected. Please email me at', ' for now.');

  const total = files.length + 2; let done = 0;
  const tick = () => { $('i', prog).style.width = Math.round(++done / total * 100) + '%'; };
  send.disabled = true; prog.hidden = false; $('i', prog).style.width = '3%'; say('Sending…');
  try {
    const { token } = await post({
      action: 'start', website_url_hp: f.website_url_hp.value, service: 'Presentations · Medical',
      name: f.name.value, email: f.email.value, whatsapp: f.cc.selectedOptions[0].dataset.code + ' ' + f.whatsapp.value.trim(),
      brand: f.brand.value, product: f.product.value, website: f.website.value,
      slides: f.slides.value, deadline: f.deadline.value, language: f.language.value, deck_style: f.deck_style.value
    });
    tick();
    for (const [i, x] of files.entries()) {
      say(`Sending ${x.file.name} (${i + 1} of ${files.length})…`);
      await post({ action: 'file', token, kind: x.kind, name: x.file.name, mime: x.file.type, data: await base64(x.file) }); tick();
    }
    await post({ action: 'finish', token, notes: f.notes.value }); tick();
    form.hidden = true; $('.f-done').hidden = false; $('.f-done').focus();
  } catch (err) {
    send.disabled = false; prog.hidden = true;
    sayMail((err?.message ? err.message + ' ' : '') + 'If it keeps failing, email me at', '.');
  }
});
