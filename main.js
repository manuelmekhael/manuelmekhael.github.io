const NOTE = 'Concept project. Self-initiated, not commissioned by or affiliated with the brand. Data is illustrative.';
const P = {
  1: { name: 'Panda', kind: 'Loyalty programme proposal, Arabic', text: 'A study and design proposal for a grocery loyalty programme, from understanding shoppers to testing the programme in branches. One leaf shape runs through the deck and frames the photos, cards and key numbers.', slides: [1,2,3,4,5,6,7,9,10,11,14,18], pair: 6, pairText: 'the three project phases' },
  2: { name: 'Mouwasat', kind: 'Company profile 2027, Arabic', text: "A hospital group's profile: its history, network, quality and results. A single thin line travels across the slides and carries the headings, the timeline and the icons.", slides: [1,3,4,6,8,9,12,13,15,16,18,19], pair: 8, pairText: 'the network in numbers' },
  3: { name: 'Careem', kind: 'Saudi brand positioning strategy, English', text: 'A strategy workshop deck that goes from research findings to audience segments and a go-to-market roadmap. 3D objects and one green circle tie the photos, charts and tables together.', slides: [1,4,5,6,8,9,10,12,14,17,18,21], pair: 10, pairText: 'the usage gaps' },
  4: { name: 'Jarir Bookstore', kind: 'Back to school campaign strategy, Arabic', text: 'Shopper insights and a campaign plan, held together by a red ribbon and school supplies.', slides: [1,5,9,13,14,18] },
  5: { name: 'QSR Brand Tracker', kind: 'Quarterly data report, English', text: 'Survey results for five fast-food brands. Fries become the bar chart and cola glasses show the funnel.', slides: [1,2,5,6,10,15] },
  6: { name: 'Nahdi', kind: 'Pharmacy shopper research report, English', text: 'Findings on how people choose a pharmacy, with charts shaped like capsules and measuring cups.', slides: [1,7,10,11,17,19] },
  7: { name: 'Dr. Sulaiman Al Habib', kind: 'Patient experience study proposal, Arabic', text: 'A research proposal built on one petal shape, used for the photos, the icons and the sample chart.', slides: [1,4,5,6,9,13] },
  8: { name: 'Saudia', kind: 'Guest experience tracker, English', text: 'Satisfaction results laid out along the journey, from booking to baggage delivery.', slides: [1,3,10,11,14,18] },
  9: { name: 'Panadol Cold + Flu', kind: 'Winter campaign plan, English', text: 'A GCC campaign plan with the product pack as the main visual and yellow kept for what matters most.', slides: [1,4,6,8,9,12] },
  10: { name: "barn's", kind: 'Brand health study proposal, English', text: 'A research proposal with handwritten titles, coffee details and plenty of space.', slides: [1,4,9,10,11,17] },
  11: { name: 'Hikma', kind: 'Medical engagement plan, English', text: 'A plan for engaging physicians on biosimilars, using ancient columns to hold up the three strategy pillars.', slides: [1,4,7,8,11,16] }
};
const HERO = [[3,1],[1,6],[2,8],[5,5],[8,10],[4,1],[6,10],[11,11]];
const two = n => String(n).padStart(2, '0');
const file = (p, s) => `${two(p)}-s${two(s)}.jpg`;
const alt = (p, s) => `${P[p].name}, slide ${P[p].slides.indexOf(s) + 1} of ${P[p].slides.length}`;
const slide = (p, s, big, eager) => `<button type="button" class="s${big ? ' big' : ''}" data-open="${p},${s}"><img src="${big ? 'slides' : 'thumbs'}/${file(p, s)}" width="${big ? 1600 : 640}" height="${big ? 900 : 360}" ${eager ? '' : 'loading="lazy" '}alt="${alt(p, s)}"></button>`;
const $ = id => document.getElementById(id);

$('hero-slides').innerHTML = HERO.map(([p, s], i) => slide(p, s, i === 0, true)).join('') + '<a class="s all" href="#work" style="text-decoration:none">All 11 projects</a>';

$('main-projects').innerHTML = [1, 2, 3].map(p => {
  const d = P[p];
  return `<article class="project" id="project-${p}">
    <div class="p-head"><div><h3>${d.name}</h3><p class="kind">${d.kind}</p></div><div><p>${d.text}</p><p class="concept">${NOTE}</p></div></div>
    <div class="sorter">${d.slides.map((s, i) => slide(p, s, i === 0)).join('')}<button type="button" class="s all" data-open="${p},${d.slides[0]}">View all ${d.slides.length} slides</button></div>
    <div class="ba"><figure><figcaption>Before: ${d.pairText}</figcaption><button type="button" class="s raw" data-img="slides/${two(p)}-before.jpg" data-cap="${d.name}: the raw slide"><img src="slides/${two(p)}-before.jpg" width="1600" height="900" loading="lazy" alt="${d.name}, the raw slide before design"></button></figure>
    <figure><figcaption>After</figcaption><button type="button" class="s" data-open="${p},${d.pair}"><img src="slides/${file(p, d.pair)}" width="1600" height="900" loading="lazy" alt="${d.name}, the same slide after design"></button></figure></div>
  </article>`;
}).join('');

$('other-projects').innerHTML = [4, 5, 6, 7, 8, 9, 10, 11].map(p => {
  const d = P[p];
  return `<article class="other" id="project-${p}">${slide(p, d.slides[0], true)}<div class="strip">${d.slides.slice(1).map(s => slide(p, s)).join('')}</div>
    <h4>${d.name}</h4><p class="kind">${d.kind}</p><p>${d.text}</p><p class="concept">${NOTE}</p></article>`;
}).join('');

/* Viewer */
const v = $('viewer'), img = $('v-img');
let cur = null, from = null;
function show() {
  const { p, i } = cur, d = P[p];
  img.src = 'slides/' + file(p, d.slides[i]);
  img.alt = alt(p, d.slides[i]);
  $('v-title').textContent = d.name;
  $('v-count').textContent = `${i + 1} / ${d.slides.length}`;
  $('v-note').textContent = NOTE;
  $('v-prev').hidden = $('v-next').hidden = false;
  const n = d.slides[(i + 1) % d.slides.length];
  new Image().src = 'slides/' + file(p, n);
}
function step(by) {
  if (!cur) return;
  const len = P[cur.p].slides.length;
  cur.i = (cur.i + by + len) % len;
  show();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open],[data-img]');
  if (!b) return;
  from = b;
  if (b.dataset.open) {
    const [p, s] = b.dataset.open.split(',').map(Number);
    cur = { p, i: P[p].slides.indexOf(s) };
    show();
  } else {
    cur = null;
    img.src = b.dataset.img;
    img.alt = b.querySelector('img').alt;
    $('v-title').textContent = b.dataset.cap;
    $('v-count').textContent = '';
    $('v-note').textContent = NOTE;
    $('v-prev').hidden = $('v-next').hidden = true;
  }
  v.showModal();
  document.documentElement.style.overflow = 'hidden';
});
$('v-prev').onclick = () => step(-1);
$('v-next').onclick = () => step(1);
$('v-close').onclick = () => v.close();
v.addEventListener('close', () => { document.documentElement.style.overflow = ''; if (from) from.focus({ preventScroll: true }); });
v.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
let x0 = null, y0 = null;
const stage = v.querySelector('.v-stage');
stage.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
stage.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  x0 = null;
});
