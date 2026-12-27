const NOTE = 'Concept project. Self-initiated, not commissioned by or affiliated with the brand. Data is illustrative.';
const P = {
  1: { name: 'Panda', kind: 'Loyalty programme proposal, Arabic', text: 'A study and design proposal for a grocery loyalty programme, from understanding shoppers to testing the programme in branches. One leaf shape runs through the deck and frames the photos, cards and key numbers.', slides: [1,2,3,4,5,6,7,9,10,11,14,18], pair: 6, pairText: 'the three project phases' },
  2: { name: 'Mouwasat', kind: 'Company profile 2027, Arabic', text: "A hospital group's profile: its history, network, quality and results. A single thin line travels across the slides and carries the headings, the timeline and the icons.", slides: [1,3,4,6,8,9,12,13,15,16,18,19], pair: 8, pairText: 'the network in numbers' },
  3: { name: 'Careem', kind: 'Saudi brand positioning strategy, English', text: 'A strategy workshop deck that goes from research findings to audience segments and a go-to-market roadmap. 3D objects and one green circle tie the photos, charts and tables together.', slides: [1,4,5,6,8,9,10,12,14,17,18,21], pair: 10, pairText: 'the usage gaps' },
  4: { name: 'Jarir Bookstore', short: 'Jarir', kind: 'Back to school campaign strategy, Arabic', text: 'Shopper insights and a campaign plan, held together by a red ribbon and school supplies.', slides: [1,5,9,13,14,18] },
  5: { name: 'QSR Brand Tracker', short: 'QSR', kind: 'Quarterly data report, English', text: 'Survey results for five fast-food brands. Fries become the bar chart and cola glasses show the funnel.', slides: [1,2,5,6,10,15] },
  6: { name: 'Nahdi', kind: 'Pharmacy shopper research report, English', text: 'Findings on how people choose a pharmacy, with charts shaped like capsules and measuring cups.', slides: [1,7,10,11,17,19] },
  7: { name: 'Dr. Sulaiman Al Habib', short: 'Al Habib', kind: 'Patient experience study proposal, Arabic', text: 'A research proposal built on one petal shape, used for the photos, the icons and the sample chart.', slides: [1,4,5,6,9,13] },
  8: { name: 'Saudia', kind: 'Guest experience tracker, English', text: 'Satisfaction results laid out along the journey, from booking to baggage delivery.', slides: [1,3,10,11,14,18] },
  9: { name: 'Panadol Cold + Flu', short: 'Panadol', kind: 'Winter campaign plan, English', text: 'A GCC campaign plan with the product pack as the main visual and yellow kept for what matters most.', slides: [1,4,6,8,9,12] },
  10: { name: "barn's", kind: 'Brand health study proposal, English', text: 'A research proposal with handwritten titles, coffee details and plenty of space.', slides: [1,4,9,10,11,17] },
  11: { name: 'Hikma', kind: 'Medical engagement plan, English', text: 'A plan for engaging physicians on biosimilars, using ancient columns to hold up the three strategy pillars.', slides: [1,4,7,8,11,16] }
};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const two = n => String(n).padStart(2, '0');
const slideSrc = (p, s) => `slides/${two(p)}-s${two(s)}.jpg`;
const thumbSrc = (p, s) => `thumbs/${two(p)}-s${two(s)}.jpg`;
const short = p => P[p].short || P[p].name;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* A project cover that opens the project */
const cover = (p, big, eager) => `<img src="${(big ? slideSrc : thumbSrc)(p, 1)}" width="${big ? 1600 : 640}" height="${big ? 900 : 360}" ${eager ? '' : 'loading="lazy" '}alt="${P[p].name} deck, cover slide">`;

/* Drag to compare the raw slide with the finished one */
const compare = p => `<figure class="cmp-wrap${/Arabic$/.test(P[p].kind) ? ' ar' : ''}"><div class="cmp" style="--x:50%">
  <img src="${slideSrc(p, P[p].pair)}" width="1600" height="900" loading="lazy" alt="${P[p].name}: ${P[p].pairText}, finished slide">
  <img class="raw" src="slides/${two(p)}-before.jpg" width="1600" height="900" loading="lazy" alt="${P[p].name}: ${P[p].pairText}, raw slide">
  <input type="range" min="0" max="100" value="50" aria-label="Compare the raw slide with the finished slide"><i aria-hidden="true"></i></div>
  <figcaption><span>Before: the raw slide</span><span>After</span></figcaption></figure>`;
document.addEventListener('input', e => { const c = e.target.closest('.cmp'); if (c) c.style.setProperty('--x', e.target.value + '%'); });

/* Project page */
const home = $('#home'), page = $('#project');
let open = 0, at = 0, homeY = null;
function build(p) {
  const d = P[p], n = d.slides.length, next = p % 11 + 1;
  page.innerHTML = `
  <a class="back" href="#work">Back to projects</a><div class="p-head">
    <h1 tabindex="-1">${d.name}</h1><p class="kind">${d.kind}</p><p class="text">${d.text}</p><p class="note">${NOTE}</p></div>
  <div class="viewer" role="group" aria-label="${d.name} slides">
    <ol class="track" tabindex="0" aria-label="Slides, use the arrow keys">${d.slides.map((s, i) => `<li><img src="${slideSrc(p, s)}" width="1600" height="900" ${i ? 'loading="lazy" ' : ''}alt="${d.name}, slide ${i + 1} of ${n}"></li>`).join('')}</ol>
    <div class="bar"><button type="button" data-by="-1">Previous</button><span class="count" aria-live="polite">1 / ${n}</span><button type="button" data-by="1">Next</button>${document.fullscreenEnabled ? '<button type="button" class="full">Full screen</button>' : ''}</div>
  </div>
  <div class="strip">${d.slides.map((s, i) => `<button type="button" data-to="${i}" aria-label="Slide ${i + 1}"><img src="${thumbSrc(p, s)}" width="640" height="360" loading="lazy" alt=""></button>`).join('')}</div>
  ${d.pair ? `<div class="pair"><h2>From raw slide to finished</h2><p>Drag the line to compare ${d.pairText}.</p>${compare(p)}</div>` : ''}
  <a class="next" href="#project-${next}"><span>Next project</span><strong>${P[next].name}</strong><img src="${thumbSrc(next, 1)}" width="640" height="360" loading="lazy" alt=""></a>`;
  at = 0; mark();
  $('.track', page).addEventListener('scroll', () => {
    const t = $('.track', page), mid = t.scrollLeft + t.clientWidth / 2;
    const i = [...t.children].findIndex(li => li.offsetLeft + li.offsetWidth > mid);
    if (i >= 0 && i !== at) { at = i; mark(); }
  }, { passive: true });
}
function mark() {
  $('.count', page).textContent = `${at + 1} / ${P[open].slides.length}`;
  $$('.strip button', page).forEach((b, i) => {
    b.toggleAttribute('aria-current', i === at);
    if (i === at) { const s = b.parentElement; s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }
  });
}
function go(i) {
  const t = $('.track', page), li = t.children[Math.max(0, Math.min(i, t.children.length - 1))];
  t.scrollTo({ left: li.offsetLeft - (t.clientWidth - li.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
}
page.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.by) go(at + +b.dataset.by);
  if (b.dataset.to) go(+b.dataset.to);
  if (b.classList.contains('full')) document.fullscreenElement ? document.exitFullscreen() : $('.viewer', page).requestFullscreen();
});
document.addEventListener('fullscreenchange', () => {
  const b = $('.full', page); if (!b) return;
  b.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
  const i = at; requestAnimationFrame(() => { const t = $('.track', page), li = t.children[i]; t.scrollTo({ left: li.offsetLeft - (t.clientWidth - li.offsetWidth) / 2, behavior: 'instant' }); });
});
addEventListener('keydown', e => {
  if (!open || e.target.matches?.('input') || $('dialog[open]')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
});

/* The cover the visitor is looking at: each project has one in the film strip and one on its own screen */
function onScreen(p) {
  const c = $$(`[data-cover="${p}"]`), a = c.find(x => x.matches(':hover,:focus-visible')) || c.find(x => { const r = x.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
  return a && $('img', a);
}

/* The address decides what shows: #project-3 is a project page, anything else is the home page */
function route(first) {
  const m = location.hash.match(/^#project-(\d+)$/), p = m && P[m[1]] ? +m[1] : 0, was = open;
  if (p === was && !first) { if (!p) scrollToHash(); return; }
  const swap = () => {
    if (!was && !first) homeY = keepY;
    open = p; home.hidden = !!p; page.hidden = !p;
    document.body.classList.toggle('in-project', !!p);
    document.title = (p ? P[p].name + ' | ' : '') + 'Manuel Samuel Mekhael, Presentation Designer';
    if (p) { build(p); window.goatcounter?.count?.({ path: 'project: ' + P[p].name, title: P[p].name, event: true }); scrollTo({ top: 0, behavior: 'instant' }); if (!first) $('h1', page).focus({ preventScroll: true }); }
    else { page.innerHTML = ''; dispatchEvent(new Event('homeshown')); if (was && homeY !== null && location.hash === '#work') scrollTo({ top: homeY, behavior: 'instant' }); else scrollToHash(); }
  };
  const from = was ? $('.track li img', page) : onScreen(p);
  if (first || calm || !document.startViewTransition) return swap();
  if (from && at === 0) from.style.viewTransitionName = 'cover';
  let to;
  document.startViewTransition(() => {
    if (from) from.style.viewTransitionName = '';
    swap();
    to = p ? $('.track li img', page) : onScreen(was);
    if (to) to.style.viewTransitionName = 'cover';
  }).finished.finally(() => { if (to) to.style.viewTransitionName = ''; });
}
function scrollToHash() { const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
let keepY = 0;
addEventListener('scroll', () => { if (!open) keepY = scrollY; }, { passive: true });
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => route());

/* Home page */
const ALL = Object.keys(P).map(Number);
$('#film').innerHTML = ALL.map(p => `<li><a href="#project-${p}" data-cover="${p}"><img src="thumbs/mini-${two(p)}.jpg" width="384" height="216" alt=""><span>${short(p)}</span></a></li>`).join('');
$('#ai-cmp').innerHTML = compare(3);
$('#work').innerHTML = ALL.map(p => `<article class="scr" id="s${p}"><div class="word" aria-hidden="true">${short(p)}</div>
  <a href="#project-${p}" data-cover="${p}" tabindex="-1" aria-hidden="true">${cover(p, true)}</a>
  <div class="meta"><b aria-hidden="true">${two(p)}</b><div><h2>${P[p].name}</h2><p>${P[p].kind}</p></div><a class="btn" href="#project-${p}">Open ${P[p].slides.length} slides</a></div></article>`).join('');
$('#dots').innerHTML = ALL.map(p => `<a href="#s${p}" aria-label="${P[p].name}">${two(p)}</a>`).join('');
$('#list').innerHTML = ALL.map(p => `<a href="#project-${p}"><span>${two(p)}</span>${P[p].name}</a>`).join('');
/* Each name is scaled to fill the width, and never gets taller than a third of the screen */
function fit() {
  $$('.word').forEach(w => {
    w.style.fontSize = '100px';
    const r = document.createRange(); r.selectNodeContents(w);
    const room = w.parentElement.clientWidth * (innerWidth < 900 ? .92 : .86);
    w.style.fontSize = Math.min(100 * room / r.getBoundingClientRect().width, innerHeight * .4) + 'px';
  });
}
document.fonts.ready.then(fit); addEventListener('resize', fit); addEventListener('homeshown', fit);
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#dots a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id)); }), { rootMargin: '-50% 0px -50% 0px' });
$$('.scr').forEach(s => seen.observe(s));
new IntersectionObserver(([e]) => $('#dots').classList.toggle('on', e.isIntersecting), { rootMargin: '-50% 0px -50% 0px' }).observe($('#work'));
/* On phones the four AI steps are tiles: a tap swaps the short line for the full text, one tile at a time */
$('.steps').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const on = b.getAttribute('aria-expanded') !== 'true';
  $$('.steps button').forEach(x => x.setAttribute('aria-expanded', x === b && on));
});
/* The dunes fade behind long reading sections */
const dim = () => { const a = $('#ai').getBoundingClientRect(), c = $('#contact').getBoundingClientRect(); document.body.style.setProperty('--dim', open ? .5 : a.top < innerHeight * .6 && c.top > innerHeight * .5 ? .78 : 0); };
addEventListener('scroll', dim, { passive: true }); addEventListener('hashchange', () => setTimeout(dim, 60));
const menu = $('#menu');
$('#all').onclick = () => { menu.showModal(); menu.scrollTop = 0; };
menu.addEventListener('click', e => { if (e.target.closest('a,.shut')) menu.close(); });
route(true); dim();
