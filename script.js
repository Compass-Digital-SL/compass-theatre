/* ==========================================================================
   NOIRÉ CINEMA · fictional cinema concept by Compass Digital
   Everything below (films, venues, schedules, prices, seats, bookings) is
   demonstration data. No real seats are reserved and no payment is taken.
   ========================================================================== */
(() => {
'use strict';
window.__noire = true;

/* --------------------------------------------------------------------------
   1. DEMO DATA: edit films, venues, prices and seat layouts here
   -------------------------------------------------------------------------- */
const DATA = {
  currency: 'LKR',
  featured: 'quiet-orbit',
  films: [
    { id: 'quiet-orbit', title: 'The Quiet Orbit', tagline: 'Above the weather, someone is still listening.',
      genres: ['Sci-Fi', 'Drama'], runtime: 134, rating: '13+', release: '2026-11-20',
      synopsis: 'Salvage pilot Ilse Marrow answers a distress call from a research station that went silent eleven years ago, and finds its last crew member still keeping the lights on. A slow-burning orbital drama about grief, gravity and the people we refuse to let go.',
      director: 'Anouk Verhaegen',
      cast: [['Liv Andersen-Cole', 'Ilse Marrow'], ['Tomás Ferreira', 'Dr. Caius Ren'], ['Amara Nwosu', 'Flight Director Obi'], ['Jun-ho Bae', 'Eli Marrow']],
      formats: ['grand', 'studio', 'salon'], cinemas: ['harbour', 'mill', 'lantern'], slots: 'epic',
      teaser: ['Eleven years of silence.', 'Then one signal.'], focal: '55% 45%' },
    { id: 'ninth-carriage', title: 'The Ninth Carriage', tagline: 'Eight carriages are on the timetable.',
      genres: ['Action', 'Thriller'], runtime: 118, rating: '16+', release: '2026-11-27',
      synopsis: 'When an overnight freight train picks up a carriage that isn’t on any manifest, off-duty rail inspector Dara Kessin has until the border crossing at dawn to find out who, or what, is riding in it.',
      director: 'Marcus Oyelaran',
      cast: [['Noor Haddad', 'Dara Kessin'], ['Viktor Lindqvist', 'The Conductor'], ['Priya Raman', 'Agent Sefton'], ['Callum Reyes', 'Benny Ash']],
      formats: ['grand', 'studio'], cinemas: ['harbour', 'mill'], slots: 'late',
      teaser: ['One night train.', 'One carriage too many.'], focal: '40% 50%' },
    { id: 'salt-widow', title: 'The Salt Widow', tagline: 'The sea gives back what it wants.',
      genres: ['Drama'], runtime: 126, rating: '13+', release: '2026-11-13',
      synopsis: 'A lighthouse keeper’s widow refuses to leave a vanishing island after the last ferry is cancelled. Over one storm season, her stubborn kindness draws the strangest neighbours to her door.',
      director: 'Catriona Lisle',
      cast: [['Agnes Moreau-Lind', 'Edda Faire'], ['Samuel Achebe-Grant', 'The Ferryman'], ['Rosa Delgado', 'Mira'], ['Finn Calloway', 'Teo']],
      formats: ['studio', 'salon'], cinemas: ['harbour', 'lantern'], slots: 'day',
      teaser: ['The last ferry has gone.', 'She is staying.'], focal: '62% 50%' },
    { id: 'glass-orchard', title: 'The Glass Orchard', tagline: 'Every light is on. Nobody is home.',
      genres: ['Thriller', 'Mystery'], runtime: 109, rating: '16+', release: '2026-11-27',
      synopsis: 'A botanist house-sitting a remote estate notices the greenhouse lights switching on at 3:12 every night. The cameras show nothing. The plants keep growing toward the house.',
      director: 'Henrik Saar',
      cast: [['Isla Brennan', 'Nell Avery'], ['Dev Malhotra', 'Jonah Pike'], ['Odile Fournier', 'Mrs. Wren']],
      formats: ['studio', 'salon'], cinemas: ['mill', 'lantern'], slots: 'late',
      teaser: ['3:12 a.m.', 'The lights come on again.'], focal: '50% 60%' },
    { id: 'paper-moon', title: 'Pip and the Paper Moon', tagline: 'Fold the sky. Find your way home.',
      genres: ['Animation', 'Adventure', 'Family'], runtime: 94, rating: 'ALL', release: '2026-11-20',
      synopsis: 'When a storm tears the paper moon from the sky above Origami Bay, a small folded fox named Pip sets out to fold it back, before the tide forgets the way home.',
      director: 'Yuki Tanabe-Ross', castLabel: 'Voice cast',
      cast: [['Mila Ortega', 'Pip'], ['Bertrand Achterberg', 'Captain Crease'], ['Hana Lee', 'Luna'], ['Desmond Oduya', 'Old Gull']],
      formats: ['grand', 'studio'], cinemas: ['harbour', 'mill', 'lantern'], slots: 'family',
      teaser: ['Somewhere above Origami Bay…', 'a small fox has a big job.'], focal: '50% 50%' },
    { id: 'understudy', title: 'Everybody’s Understudy', tagline: 'The show must go on. Unfortunately.',
      genres: ['Comedy'], runtime: 101, rating: '10+', release: '2026-12-04',
      synopsis: 'On opening night, the entire cast of a provincial musical comes down with the same mysterious cold, and the only person left who knows every line is the theatre’s nervous usher, Gil.',
      director: 'Paloma Ruiz-Fenwick',
      cast: [['Oliver Penhaligon', 'Gil Barnaby'], ['Grace Adebayo', 'Dame Florence Hale'], ['Rupert Kwan', 'Felix, the director'], ['Hattie Bloom', 'Stage Manager Jo']],
      formats: ['studio', 'grand'], cinemas: ['harbour', 'mill', 'lantern'], slots: 'day',
      teaser: ['Opening night.', 'Nobody else can go on.'], focal: '50% 50%' },
    { id: 'changeover', title: 'Changeover', tagline: 'Every reel has an ending. This one has a second act.',
      genres: ['Drama'], runtime: 122, rating: '10+', release: '2026-12-26',
      synopsis: 'The last projectionist in a seaside picture house has one week to train his replacement: a teenager who has never seen film run through a gate. A love letter to the people behind the light.',
      director: 'Lorenzo Bianchi-Moore',
      cast: [['Walter Okafor', 'Abe Lowell'], ['Zara Whitlock', 'Juniper'], ['Hiroshi Kanda', 'Mr. Petrie']],
      formats: ['studio', 'salon'], cinemas: ['harbour', 'lantern'], slots: 'day',
      teaser: ['One week.', 'One last reel.'], focal: '35% 50%' },
    { id: 'emberfall', title: 'Emberfall', tagline: 'Some maps are written in fire.',
      genres: ['Adventure', 'Action'], runtime: 141, rating: '10+', release: '2027-01-15',
      synopsis: 'A volcanologist and her estranged son cross a newly woken island to recover the last research team’s data, racing the eruption that is redrawing the coastline beneath their feet.',
      director: 'Rafael Montiel',
      cast: [['Helena Brandt', 'Dr. Ana Varga'], ['Kofi Mensah-Hart', 'Leo Varga'], ['Ioana Dragomir', 'Pilot Sela Roe']],
      formats: ['grand', 'studio'], cinemas: ['harbour', 'mill', 'lantern'], slots: 'epic',
      teaser: ['The island woke up.', 'The map is changing.'], focal: '40% 40%' },
    { id: 'static-bloom', title: 'Static Bloom', tagline: 'It started glowing the night the signals stopped.',
      genres: ['Sci-Fi', 'Thriller'], runtime: 116, rating: '16+', release: '2027-02-05',
      synopsis: 'After every radio on the coast falls silent, a marine biologist discovers the bay’s jellyfish are pulsing in perfect sync, and the pattern is moving closer to shore.',
      director: 'Selin Aydın',
      cast: [['Maya Lindgren', 'Dr. Rhea Sato'], ['Elias Brandvold', 'Harbourmaster Kell'], ['Kenji Ota', 'Tomo']],
      formats: ['grand', 'studio', 'salon'], cinemas: ['harbour', 'mill', 'lantern'], slots: 'late',
      teaser: ['Every radio went quiet.', 'The water started to glow.'], focal: '45% 50%' },
    { id: 'kingfisher', title: 'The Kingfisher Protocol', tagline: 'One signal. Twelve hours. No second chances.',
      genres: ['Action', 'Thriller'], runtime: 128, rating: '13+', release: '2027-03-12',
      synopsis: 'A retired extraction specialist is pulled back for a single night in a city she swore she’d never return to, where every streetlight seems to know her name.',
      director: 'Ayo Bankole',
      cast: [['Celeste Moreau', 'Wren Calder'], ['Idris Fanning', 'Marlow'], ['Lena Vogt', 'The Handler']],
      formats: ['grand', 'studio'], cinemas: ['harbour', 'mill'], slots: 'late',
      teaser: ['She said one more night.', 'She meant it.'], focal: '50% 40%' }
  ],
  cinemas: [
    { id: 'harbour', name: 'Harbour Quarter', area: 'Waterfront district',
      screens: [{ id: 'h1', name: 'Screen 1', type: 'grand' }, { id: 'h2', name: 'Screen 2', type: 'studio' }, { id: 'h3', name: 'Salon 3', type: 'salon' }] },
    { id: 'mill', name: 'Old Mill Yard', area: 'Canal-side, east bank',
      screens: [{ id: 'm1', name: 'Screen 1', type: 'grand' }, { id: 'm2', name: 'Screen 2', type: 'studio' }] },
    { id: 'lantern', name: 'Lantern Hill', area: 'Upper town',
      screens: [{ id: 'l1', name: 'Screen 1', type: 'studio' }, { id: 'l2', name: 'Screen 2', type: 'studio' }, { id: 'l3', name: 'Salon 3', type: 'salon' }] }
  ],
  formats: {
    grand: { name: 'Grand', blurb: 'Large-format auditorium with a wall-to-wall screen' },
    studio: { name: 'Studio', blurb: 'Intimate auditorium with steep raked rows' },
    salon: { name: 'Salon', blurb: 'Recliner pairs only, with in-seat service (concept)' }
  },
  prices: {
    standard: { adult: 2400, child: 1600 },
    salon: { adult: 4200, child: 3000 },
    upgrade: { classic: 0, prime: 600, recliner: 1800 }
  },
  ratings: {
    'ALL': 'All ages', '10+': 'Ages 10 and over', '13+': 'Ages 13 and over', '16+': 'Ages 16 and over'
  },
  childRatings: ['ALL', '10+'],
  maxTickets: 10,
  slotSets: {
    family: ['10:20', '12:45', '15:10', '17:35'],
    day: ['12:30', '15:20', '18:10', '20:55'],
    late: ['14:05', '17:15', '20:20', '22:50'],
    epic: ['11:40', '15:00', '18:30', '21:50']
  },
  cinemaOffset: { harbour: 0, mill: 15, lantern: -10 }
};

/* Seat layouts. Rows skip "I". Zones: classic, prime, recliner. */
function buildLayout(type) {
  const spec = [];
  if (type === 'grand') {
    'ABCDEFGHJK'.split('').forEach(r => spec.push({ r, blocks: [4, 10, 4],
      zone: n => ('EFGH'.includes(r) && n >= 5 && n <= 14) ? 'prime' : 'classic',
      wheel: r === 'K' ? [1, 2, 17, 18] : [] }));
    'LM'.split('').forEach((r, i) => spec.push({ r, blocks: [2, 2, 2, 2, 2, 2], zone: () => 'recliner', gap: i === 0 }));
  } else if (type === 'studio') {
    'ABCDEFGH'.split('').forEach(r => spec.push({ r, blocks: [3, 8, 3],
      zone: n => ('DEF'.includes(r) && n >= 4 && n <= 11) ? 'prime' : 'classic',
      wheel: r === 'H' ? [1, 14] : [] }));
  } else {
    'ABCDE'.split('').forEach(r => spec.push({ r, blocks: [2, 2, 2, 2], zone: () => 'recliner' }));
  }
  const rows = spec.map(s => {
    let n = 0;
    const blocks = s.blocks.map(len => Array.from({ length: len }, () => {
      n += 1;
      return { id: s.r + n, row: s.r, n, zone: s.zone(n), wheel: (s.wheel || []).includes(n) };
    }));
    return { r: s.r, blocks, gap: !!s.gap };
  });
  const seats = rows.flatMap(r => r.blocks.flat());
  const byId = new Map(seats.map(s => [s.id, s]));
  return { type, rows, seats, byId, count: seats.length };
}
const LAYOUTS = { grand: buildLayout('grand'), studio: buildLayout('studio'), salon: buildLayout('salon') };

/* --------------------------------------------------------------------------
   2. UTILITIES
   -------------------------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => `${DATA.currency} ${Math.round(n).toLocaleString('en-US')}`;
const pad = n => String(n).padStart(2, '0');
const hash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rngFrom = seed => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fromMin = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
const todayKey = () => keyOf(new Date());
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const fmtDate = (k, o = { weekday: 'short', day: 'numeric', month: 'short' }) => parseKey(k).toLocaleDateString('en-GB', o);
const fmtLong = k => parseKey(k).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const dayLabel = k => { const t = todayKey(); if (k === t) return 'Today'; const tm = new Date(); tm.setDate(tm.getDate() + 1); if (k === keyOf(tm)) return 'Tomorrow'; return fmtDate(k); };
const runtime = m => `${Math.floor(m / 60)}h ${pad(m % 60)}m`;
const film = id => DATA.films.find(f => f.id === id);
const cinema = id => DATA.cinemas.find(c => c.id === id);
const poster = (f, w = 500) => `assets/posters/${f.id}-${w}.webp`;
const backdrop = (f, w = 1200) => `assets/backdrops/${f.id}-${w}.webp`;
const isReleased = (f, k = todayKey()) => f.release <= k;
const days = (n = 7) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return keyOf(d); });
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('is-on'), 3400);
}
function hideToast() { clearTimeout(toastTimer); $('#toast').classList.remove('is-on'); }
function announce(msg) { const a = $('#announcer'); a.textContent = ''; setTimeout(() => { a.textContent = msg; }, 30); }

/* --------------------------------------------------------------------------
   3. SCHEDULE ENGINE: deterministic demo showtimes per film, cinema and date
   -------------------------------------------------------------------------- */
const showCache = new Map();
function genShows(f, c, k) {
  const ck = `${f.id}|${c.id}|${k}`;
  if (showCache.has(ck)) return showCache.get(ck);
  let out = [];
  if (f.cinemas.includes(c.id) && isReleased(f, k)) {
    const rng = rngFrom(hash(ck));
    const dow = parseKey(k).getDay();
    const weekend = dow === 0 || dow === 6;
    const featured = f.id === DATA.featured;
    if (featured || rng() > 0.12) {
      const slots = [...DATA.slotSets[f.slots]];
      if (weekend && f.slots === 'family') slots.unshift('09:30');
      const n = featured ? slots.length : Math.min(slots.length, 2 + Math.floor(rng() * 3));
      while (slots.length > n) slots.splice(Math.floor(rng() * (slots.length - 1)), 1);
      const screens = c.screens.filter(s => f.formats.includes(s.type));
      const filmShift = (DATA.films.indexOf(f) % 3) * 5;
      if (screens.length) {
        out = slots.map(t => {
          const mins = toMin(t) + DATA.cinemaOffset[c.id] + filmShift;
          const time = fromMin(mins);
          let pool = screens.filter(s => mins >= 18 * 60 || s.type !== 'salon');
          if (!pool.length) pool = screens;
          const screen = pool[Math.floor(rng() * pool.length)];
          const evening = mins >= 18 * 60;
          return {
            id: `${f.id}|${c.id}|${k}|${time.replace(':', '')}`,
            filmId: f.id, cinemaId: c.id, date: k, time, mins, screen,
            occ: Math.min(0.9, 0.1 + rng() * 0.4 + (evening ? 0.14 : 0) + (weekend ? 0.1 : 0)),
            soldOut: rng() < 0.05
          };
        }).sort((a, b) => a.mins - b.mins);
      }
    }
  }
  showCache.set(ck, out);
  return out;
}
/* bookable shows (hides times that have already started today) */
function shows(filmId, cinemaId, k) {
  const f = film(filmId), c = cinema(cinemaId);
  if (!f || !c) return [];
  const list = genShows(f, c, k);
  if (k !== todayKey()) return list;
  const cut = nowMin() + 15;
  return list.filter(s => s.mins >= cut);
}
function showById(id) {
  if (!id) return null;
  const [fid, cid, k] = id.split('|');
  return shows(fid, cid, k).find(s => s.id === id) || null;
}
function filmShowsWeek(filmId) {
  return days().flatMap(k => DATA.cinemas.flatMap(c => shows(filmId, c.id, k)));
}
function nextShows(filmId, limit = 5) {
  return filmShowsWeek(filmId).filter(s => !s.soldOut).sort((a, b) => (a.date + pad(a.mins)).localeCompare(b.date + pad(b.mins))).slice(0, limit);
}
function bookableFilms() { return DATA.films.filter(f => filmShowsWeek(f.id).length); }

/* seats that are unavailable for a show: seeded demo occupancy + this browser's demo bookings */
function takenSeats(show) {
  const layout = LAYOUTS[show.screen.type];
  if (show.soldOut) return new Set(layout.seats.map(s => s.id));
  const rng = rngFrom(hash(show.id + '#seats'));
  const rows = layout.rows.length;
  const taken = new Set();
  layout.rows.forEach((row, ri) => {
    const flat = row.blocks.flat();
    const depth = 1 - Math.abs(ri / Math.max(1, rows - 1) - 0.62) * 1.2;
    flat.forEach((s, si) => {
      const centre = 1 - Math.abs(si / Math.max(1, flat.length - 1) - 0.5) * 1.6;
      const p = show.occ * (0.45 + 0.55 * Math.max(0, centre)) * (0.6 + 0.6 * Math.max(0, depth));
      if (!s.wheel && rng() < p) taken.add(s.id);
    });
  });
  store.tickets().filter(t => t.showId === show.id).forEach(t => t.seats.forEach(id => taken.add(id)));
  return taken;
}
function seatsLeft(show) { return LAYOUTS[show.screen.type].count - takenSeats(show).size; }

function priceFor(show, adult, child, seatIds = []) {
  const salon = show.screen.type === 'salon';
  const base = salon ? DATA.prices.salon : DATA.prices.standard;
  const layout = LAYOUTS[show.screen.type];
  const lines = [];
  if (adult) lines.push({ label: `Adult × ${adult}`, each: base.adult, total: adult * base.adult });
  if (child) lines.push({ label: `Child × ${child}`, each: base.child, total: child * base.child });
  if (!salon) {
    ['prime', 'recliner'].forEach(z => {
      const n = seatIds.filter(id => layout.byId.get(id)?.zone === z).length;
      if (n) lines.push({ label: `${z === 'prime' ? 'Prime' : 'Recliner'} seat × ${n}`, each: DATA.prices.upgrade[z], total: n * DATA.prices.upgrade[z] });
    });
  }
  return { lines, total: lines.reduce((s, l) => s + l.total, 0), base, salon };
}

/* --------------------------------------------------------------------------
   4. STORAGE: demo draft + demo bookings live only in this browser
   -------------------------------------------------------------------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
  tickets() { return store.get('noire.tickets.v1', []); },
  addTicket(t) { const list = store.tickets(); list.unshift(t); store.set('noire.tickets.v1', list.slice(0, 20)); }
};

/* --------------------------------------------------------------------------
   5. DIALOGS: drawers, booking sheet, teaser (focus, inert, scroll lock)
   -------------------------------------------------------------------------- */
const stack = [];
let lenis = null;
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
function syncInert() {
  const top = stack[stack.length - 1];
  [...document.body.children].forEach(el => {
    if (['SCRIPT', 'STYLE'].includes(el.tagName) || el.id === 'toast' || el.id === 'announcer') return;
    el.inert = !!top && el !== top;
  });
  document.body.classList.toggle('is-locked', !!top);
  if (lenis) top ? lenis.stop() : lenis.start();
  $('#dock')?.classList.toggle('is-on', !top && dockWanted);
}
function openDialog(el, focusEl) {
  if (stack.includes(el)) return;
  el._return = document.activeElement;
  el.hidden = false;
  stack.push(el);
  syncInert();
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-open')));
  const target = focusEl || el.querySelector('.drawer__panel,.sheet__body') || el.querySelector(FOCUSABLE);
  setTimeout(() => target?.focus({ preventScroll: true }), 60);
}
function closeDialog(el) {
  const i = stack.indexOf(el);
  if (i < 0) return;
  stack.splice(i, 1);
  el.classList.remove('is-open');
  el.dispatchEvent(new CustomEvent('dialog:close'));
  const done = () => { el.hidden = true; };
  REDUCED || el.id === 'teaser' ? done() : setTimeout(done, 520);
  syncInert();
  const back = el._return;
  if (back && document.contains(back)) setTimeout(() => back.focus({ preventScroll: true }), 30);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && stack.length) { e.preventDefault(); closeDialog(stack[stack.length - 1]); }
  if (e.key === 'Tab' && stack.length) {
    const top = stack[stack.length - 1];
    const f = $$(FOCUSABLE, top).filter(x => x.offsetParent !== null || x === document.activeElement);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
document.addEventListener('click', e => {
  const c = e.target.closest('[data-close]');
  if (c) { const d = c.closest('.drawer,.sheet,.teaser'); if (d) closeDialog(d); }
});

/* --------------------------------------------------------------------------
   6. LANDING: tonight strip, programme, premieres, discovery, film drawer
   -------------------------------------------------------------------------- */
const ratingPill = f => `<span class="pill pill--rating" title="${esc(DATA.ratings[f.rating])} (demo rating)">${esc(f.rating)}</span>`;
const metaLine = f => `<div class="meta">${ratingPill(f)}<span>${esc(f.genres.join(' / '))}</span><i class="dot"></i><span>${runtime(f.runtime)}</span></div>`;

function renderTonight() {
  const t = todayKey();
  let list = DATA.films.flatMap(f => DATA.cinemas.flatMap(c => shows(f.id, c.id, t))).filter(s => !s.soldOut);
  let label = 'Tonight';
  if (!list.length) {
    const d = new Date(); d.setDate(d.getDate() + 1); const k = keyOf(d);
    list = DATA.films.flatMap(f => DATA.cinemas.flatMap(c => shows(f.id, c.id, k)));
    label = 'Tomorrow';
  }
  list.sort((a, b) => a.mins - b.mins);
  list = list.slice(0, 12);
  $('.hero__tonight-label').textContent = label;
  const item = (s, hidden) => `<button type="button" class="tonight-item" data-show="${esc(s.id)}" ${hidden ? 'tabindex="-1" aria-hidden="true"' : ''}><b>${s.time}</b> ${esc(film(s.filmId).title)} · ${esc(cinema(s.cinemaId).name)} · ${esc(DATA.formats[s.screen.type].name)}</button>`;
  $('#tonight').innerHTML = list.map(s => item(s)).join('') + list.map(s => item(s, true)).join('');
}

function timesToday(f) {
  for (const k of days()) {
    for (const c of DATA.cinemas) {
      const l = shows(f.id, c.id, k).filter(s => !s.soldOut);
      if (l.length) return { k, c, list: l };
    }
  }
  return null;
}

function renderFeature() {
  const f = film(DATA.featured);
  const t = timesToday(f);
  $('#feature').innerHTML = `
    <div class="feature__media" data-mask>
      <img src="${backdrop(f, 1200)}" srcset="${backdrop(f, 1200)} 1200w, ${backdrop(f, 2400)} 2400w" sizes="(max-width: 1440px) 92vw, 1300px" alt="Still from the fictional film ${esc(f.title)}: a red-lit helmet in darkness" loading="lazy" width="2400" height="1350" style="object-position:${f.focal}">
    </div>
    <div class="feature__body">
      <p class="feature__label"><span class="bar"></span>Featured presentation</p>
      <h3 class="feature__title"><small>A Verhaegen film</small>${esc(f.title)}</h3>
      ${metaLine(f)}
      <p class="feature__syn">${esc(f.synopsis)}</p>
      ${t ? `<div class="feature__times"><span class="feature__times-label">${esc(dayLabel(t.k))} · ${esc(t.c.name)}</span>${t.list.slice(0, 4).map(s => `<button type="button" class="time-chip" data-show="${esc(s.id)}" aria-label="Book ${esc(f.title)} at ${s.time}, ${esc(t.c.name)}">${s.time}</button>`).join('')}</div>` : ''}
      <div class="feature__actions">
        <button class="btn btn--primary" type="button" data-book="${f.id}">Book Tickets</button>
        <button class="btn btn--ghost" type="button" data-teaser="${f.id}">Watch teaser</button>
        <button class="btn btn--ghost" type="button" data-film="${f.id}">Details</button>
      </div>
    </div>
    <img class="feature__poster" src="${poster(f, 500)}" alt="" loading="lazy" width="500" height="750" aria-hidden="true">`;
}

function renderBill() {
  const list = DATA.films.filter(f => f.id !== DATA.featured && isReleased(f)).slice(0, 5);
  $('#bill').innerHTML = list.map((f, i) => {
    const n = nextShows(f.id, 1)[0];
    const wide = i === 4;
    return `<article class="bill-card" data-speed="${[0.6, -0.4, 0.9, -0.2, 0.4][i] || 0}">
      <button type="button" class="bill-card__poster" data-film="${f.id}" aria-label="${esc(f.title)}: film details" data-mask>
        <img src="${wide ? backdrop(f, 1200) : poster(f, 500)}" ${wide ? '' : `srcset="${poster(f, 500)} 500w, ${poster(f, 1000)} 1000w" sizes="(max-width: 700px) 46vw, 25vw"`} alt="" loading="lazy" width="${wide ? 1200 : 500}" height="${wide ? 675 : 750}" ${wide ? `style="object-position:${f.focal}"` : ''}>
      </button>
      <p class="bill-card__no">No. ${pad(i + 2)}${f.release === todayKey() ? ' · New today' : ''}</p>
      <h3 class="bill-card__title">${esc(f.title)}</h3>
      ${metaLine(f)}
      <p class="bill-card__next">${n ? `Next: <b>${esc(dayLabel(n.date))} ${n.time}</b> · ${esc(cinema(n.cinemaId).name)}` : 'No demo screenings this week'}</p>
      <div class="bill-card__actions"><button class="btn btn--primary btn--sm" type="button" data-book="${f.id}" ${n ? '' : 'disabled'}>Book Tickets</button><button class="link" type="button" data-film="${f.id}">Details</button></div>
    </article>`;
  }).join('');
}

function countdownHTML(f) {
  return `<div class="countdown" data-countdown="${f.release}" aria-label="Time until the demo release date">${['days', 'hrs', 'min'].map(u => `<div><b data-u="${u}">--</b><span>${u}</span></div>`).join('')}<span class="countdown__note">Demo date</span></div>`;
}
function tickCountdowns() {
  $$('[data-countdown]').forEach(el => {
    const ms = parseKey(el.dataset.countdown) - new Date();
    if (ms <= 0) { el.innerHTML = '<span class="countdown__note">Now showing (demo)</span>'; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    const set = (u, v) => { const b = el.querySelector(`[data-u="${u}"]`); if (b) b.textContent = pad(v); };
    set('days', d); set('hrs', h); set('min', m);
  });
}

function renderPremieres() {
  const list = DATA.films.filter(f => !isReleased(f)).sort((a, b) => a.release.localeCompare(b.release));
  const wrap = $('#prem-list');
  if (!list.length) { wrap.innerHTML = '<p class="bk-empty">No premieres are announced in the demo programme right now.</p>'; return; }
  wrap.innerHTML = list.map(f => `
    <article class="prem" data-prem="${f.id}">
      <div class="prem__media" data-mask>
        <img src="${backdrop(f, 1200)}" srcset="${backdrop(f, 1200)} 1200w, ${backdrop(f, 2400)} 2400w" sizes="(max-width: 900px) 92vw, 75vw" alt="Still from the fictional film ${esc(f.title)}" loading="lazy" width="2400" height="1350" style="object-position:${f.focal}">
        <button class="prem__play" type="button" data-teaser="${f.id}"><i aria-hidden="true"></i>Play teaser<span class="sr-only"> for ${esc(f.title)}</span></button>
      </div>
      <div class="prem__body">
        <img class="prem__poster" src="${poster(f, 500)}" alt="" loading="lazy" width="500" height="750" aria-hidden="true">
        <p class="stamp">In cinemas<b>${esc(fmtDate(f.release, { day: 'numeric', month: 'short', year: 'numeric' }))}</b></p>
        <h3 class="prem__title">${esc(f.title)}</h3>
        <p class="prem__tag">${esc(f.tagline)}</p>
        ${metaLine(f)}
        <p class="prem__syn">${esc(f.synopsis)}</p>
        ${countdownHTML(f)}
        <div class="prem__actions"><button class="btn btn--ghost btn--sm" type="button" data-film="${f.id}">Details</button>${filmShowsWeek(f.id).length ? `<button class="btn btn--primary btn--sm" type="button" data-book="${f.id}">Advance booking</button>` : ''}</div>
      </div>
    </article>`).join('');
  $$('.prem', wrap).forEach(p => {
    const on = () => p.classList.add('is-previewing'), off = () => p.classList.remove('is-previewing');
    const m = $('.prem__media', p);
    m.addEventListener('pointerenter', on); m.addEventListener('pointerleave', off);
    p.addEventListener('focusin', on); p.addEventListener('focusout', off);
  });
  tickCountdowns();
}

/* discovery */
const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Thriller', 'Sci-Fi', 'Animation', 'Adventure', 'Mystery', 'Family'];
const disc = { q: '', genre: 'All', status: 'all' };
function renderChips() {
  $('#genre-chips').innerHTML = GENRES.map(g => `<button type="button" class="chip" aria-pressed="${g === disc.genre}" data-genre="${g}">${g}</button>`).join('');
}
function renderResults(animate) {
  const q = disc.q.trim().toLowerCase();
  const list = DATA.films.filter(f => {
    if (disc.genre !== 'All' && !f.genres.includes(disc.genre)) return false;
    if (disc.status === 'showing' && !isReleased(f)) return false;
    if (disc.status === 'upcoming' && isReleased(f)) return false;
    if (!q) return true;
    return [f.title, f.director, ...f.cast.map(c => c[0]), ...f.genres].join(' ').toLowerCase().includes(q);
  });
  const grid = $('#results');
  const state = animate && window.Flip && document.documentElement.classList.contains('motion') ? Flip.getState(grid.children) : null;
  grid.innerHTML = list.map(f => {
    const rel = isReleased(f);
    return `<article class="card" data-flip-id="${f.id}">
      <button type="button" class="card__poster" data-film="${f.id}" aria-label="${esc(f.title)}: film details">
        <img src="${poster(f, 500)}" alt="" loading="lazy" width="500" height="750">
        <span class="card__status ${rel ? '' : 'card__status--soon'}">${rel ? 'Now showing' : 'From ' + esc(fmtDate(f.release, { day: 'numeric', month: 'short' }))}</span>
      </button>
      <h3 class="card__title">${esc(f.title)}</h3>
      ${metaLine(f)}
      <div class="card__actions">${rel ? `<button class="btn btn--primary btn--sm" type="button" data-book="${f.id}">Book</button>` : `<button class="btn btn--primary btn--sm" type="button" data-teaser="${f.id}">Teaser</button>`}<button class="btn btn--ghost btn--sm" type="button" data-film="${f.id}">Details</button></div>
    </article>`;
  }).join('');
  $('#results-count').textContent = `${list.length} ${list.length === 1 ? 'film' : 'films'}${disc.genre !== 'All' ? ' · ' + disc.genre : ''}${q ? ` · “${disc.q.trim()}”` : ''}`;
  $('#empty').hidden = !!list.length;
  if (state) Flip.from(state, { duration: 0.55, ease: 'power3.inOut', absolute: true, onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45 }), onLeave: els => gsap.to(els, { opacity: 0, duration: 0.2 }) });
}
function initDiscover() {
  renderChips(); renderResults(false);
  let t;
  $('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { disc.q = e.target.value; renderResults(true); }, 160); });
  $('#genre-chips').addEventListener('click', e => { const b = e.target.closest('[data-genre]'); if (!b) return; disc.genre = b.dataset.genre; renderChips(); renderResults(true); });
  $('#status-seg').addEventListener('click', e => { const b = e.target.closest('[data-status]'); if (!b) return; disc.status = b.dataset.status; $$('#status-seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderResults(true); });
  $('#clear-filters').addEventListener('click', () => { disc.q = ''; disc.genre = 'All'; disc.status = 'all'; $('#q').value = ''; renderChips(); $$('#status-seg button').forEach(x => x.setAttribute('aria-pressed', x.dataset.status === 'all')); renderResults(true); $('#q').focus(); });
}

/* film details drawer */
function openFilm(id) {
  const f = film(id); if (!f) return;
  const rel = isReleased(f);
  const next = nextShows(f.id, 6);
  $('#fd-body').innerHTML = `
    <div class="fd-hero"><img src="${backdrop(f, 1200)}" alt="" width="1200" height="675" style="object-position:${f.focal}"></div>
    <div class="fd-main">
      <div class="fd-head"><img src="${poster(f, 500)}" alt="Poster for the fictional film ${esc(f.title)}" width="500" height="750">
        <div><p class="eyebrow" style="margin-bottom:8px">${rel ? 'Now showing' : 'Coming ' + esc(fmtDate(f.release, { day: 'numeric', month: 'long', year: 'numeric' }))}</p><h2 class="fd-title" id="fd-title">${esc(f.title)}</h2></div></div>
      <p class="fd-tag">${esc(f.tagline)}</p>
      ${metaLine(f)}
      <p class="fd-syn">${esc(f.synopsis)}</p>
      ${rel ? '' : countdownHTML(f)}
      <section class="fd-sec"><h3>${esc(f.castLabel || 'Cast')} · fictional</h3><ul class="cast">${f.cast.map(c => `<li><b>${esc(c[0])}</b><span>${esc(c[1])}</span></li>`).join('')}</ul><p class="fd-syn" style="font-size:.9rem">Directed by ${esc(f.director)}</p></section>
      <section class="fd-sec"><h3>${next.length ? 'Next demo screenings' : 'Screenings'}</h3>
        ${next.length ? `<ul class="fd-sched">${next.map(s => `<li><button type="button" class="link" data-show="${esc(s.id)}">${esc(dayLabel(s.date))} · ${s.time}</button><span>${esc(cinema(s.cinemaId).name)} · ${esc(DATA.formats[s.screen.type].name)}</span></li>`).join('')}</ul>` : `<p class="fd-syn">${rel ? 'No demo screenings this week.' : 'Booking opens closer to the demo release date.'}</p>`}
        <p class="fineprint">Demo schedule · not real availability</p></section>
      <div class="fd-actions">
        ${next.length ? `<button class="btn btn--primary" type="button" data-book="${f.id}">Book Tickets</button>` : ''}
        <button class="btn btn--ghost" type="button" data-teaser="${f.id}">Watch teaser</button>
      </div>
    </div>`;
  tickCountdowns();
  const d = $('#film-drawer');
  d.querySelector('.drawer__panel').scrollTop = 0;
  openDialog(d);
}

/* --------------------------------------------------------------------------
   7. TEASER PLAYER: a scripted motion study built from the demo artwork
   -------------------------------------------------------------------------- */
let tz = null;
function openTeaser(id) {
  const f = film(id); if (!f) return;
  const el = $('#teaser'), stage = $('#tz-stage');
  $('#tz-title').textContent = `${f.title} · teaser preview`;
  const end = isReleased(f) ? 'Now showing at NOIRÉ' : `In cinemas ${fmtDate(f.release, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  stage.innerHTML = `
    <div class="tz-shot" data-i="0"><img src="${backdrop(f, 1200)}" alt=""></div>
    <div class="tz-card" data-i="1"><p>${esc(f.teaser[0])}</p></div>
    <div class="tz-shot" data-i="2"><img src="${backdrop(f, 2400)}" alt="" style="transform-origin:${f.focal}"></div>
    <div class="tz-card" data-i="3"><p>${esc(f.teaser[1])}</p></div>
    <div class="tz-shot" data-i="4"><img src="${poster(f, 1000)}" alt="" style="object-position:50% 35%"></div>
    <div class="tz-card" data-i="5"><p>${esc(f.tagline)}</p></div>
    <div class="tz-card is-title" data-i="6"><p>${esc(f.title)}<small>${esc(end)}</small></p></div>
    <div class="tz-flash"></div>
    <p class="sr-only">Teaser for the fictional film ${esc(f.title)}: ${esc(f.teaser.join(' '))} ${esc(f.tagline)}</p>`;
  openDialog(el, $('#tz-play'));
  el.classList.remove('is-paused');
  const parts = $$('[data-i]', stage);
  const imgs = parts.map(p => p.querySelector('img'));
  const scrub = $('#tz-scrub'), time = $('#tz-time');
  if (window.gsap) {
    const tl = gsap.timeline({ paused: true, onUpdate: () => { scrub.value = Math.round(tl.progress() * 1000); const s = Math.floor(tl.time()); time.textContent = `0:${pad(s)}`; }, onComplete: () => el.classList.add('is-paused') });
    const shot = (p, img, from, to, hold, fade = 0.5) => {
      tl.to(p, { opacity: 1, duration: fade });
      if (REDUCED) tl.to({}, { duration: hold });
      else tl.fromTo(img, from, { ...to, duration: hold + fade, ease: "none" }, "<");
      tl.to(p, { opacity: 0, duration: 0.4 }, REDUCED ? ">" : "-=0.4");
    };
    const card = (p, hold, fade = 0.6, out = true) => {
      tl.to(p, { opacity: 1, duration: fade });
      tl.to({}, { duration: hold });
      if (out) tl.to(p, { opacity: 0, duration: 0.4 });
    };
    shot(parts[0], imgs[0], { scale: 1.2, xPercent: -3 }, { scale: 1.04, xPercent: 2 }, 3.4, 0.8);
    card(parts[1], 1.7);
    shot(parts[2], imgs[2], { scale: 1.9, xPercent: 6, yPercent: -4 }, { scale: 1.55, xPercent: -4, yPercent: 2 }, 2.8, 0.3);
    tl.to($(".tz-flash", stage), { opacity: 0.9, duration: 0.06 }).to($(".tz-flash", stage), { opacity: 0, duration: 0.35 });
    card(parts[3], 1.7);
    shot(parts[4], imgs[4], { scale: 1.35, yPercent: 6 }, { scale: 1.15, yPercent: -4 }, 2.8, 0.4);
    card(parts[5], 1.9);
    card(parts[6], 2.6, 0.8, false);
    tz = tl; tl.play(0);
  } else {
    parts.forEach(p => { p.style.transition = 'opacity .6s'; });
    let i = 0; const step = () => { parts.forEach((p, j) => { p.style.opacity = j === i ? 1 : 0; }); scrub.value = Math.round(i / (parts.length - 1) * 1000); i += 1; if (i < parts.length) tzTimer = setTimeout(step, 2600); else el.classList.add('is-paused'); };
    step();
  }
}
let tzTimer;
function initTeaser() {
  const el = $('#teaser');
  $('#tz-play').addEventListener('click', () => {
    if (!tz) return;
    const paused = el.classList.toggle('is-paused');
    if (paused) tz.pause(); else { if (tz.progress() >= 1) tz.restart(); else tz.play(); }
    $('#tz-play').setAttribute('aria-label', paused ? 'Play teaser' : 'Pause teaser');
  });
  $('#tz-restart').addEventListener('click', () => { if (tz) { tz.restart(); el.classList.remove('is-paused'); } });
  $('#tz-scrub').addEventListener('input', e => { if (tz) { tz.pause(); tz.progress(e.target.value / 1000); el.classList.add('is-paused'); } });
  el.addEventListener('dialog:close', () => { tz?.kill(); tz = null; clearTimeout(tzTimer); $('#tz-stage').innerHTML = ''; });
}

/* --------------------------------------------------------------------------
   8. BOOKING JOURNEY (demo): film → cinema & date → showtime → tickets →
      seats → review → details → confirmation
   -------------------------------------------------------------------------- */
const STEPS = ['Film', 'Cinema & date', 'Showtime', 'Tickets', 'Seats', 'Review', 'Details', 'Confirmed'];
const DRAFT_KEY = 'noire.draft.v1';
const blank = () => ({ step: 0, filmId: null, cinemaId: null, date: null, showId: null, adult: 0, child: 0, seats: [] });
let bk = blank();
let bkPersonal = { name: '', email: '', phone: '', ack: false };
let bkRecord = null;   // confirmed booking currently displayed
let seatSize = null;   // null = auto fit

const bkShow = () => showById(bk.showId);
const bkTickets = () => bk.adult + bk.child;
function saveDraft() { if (bk.step < 7) store.set(DRAFT_KEY, bk); }
function loadDraft() {
  const d = store.get(DRAFT_KEY, null);
  if (!d || !film(d.filmId)) return null;
  const v = { ...blank(), ...d };
  if (v.showId && !showById(v.showId)) { v.showId = null; v.seats = []; v.date = null; v.step = Math.min(v.step, 1); }
  if (v.date && !days().includes(v.date)) { v.date = null; v.step = Math.min(v.step, 1); }
  v.step = Math.min(v.step, 5);
  return v;
}

/* highest step the current state allows */
function reachable() {
  const f = film(bk.filmId);
  if (!f || !filmShowsWeek(f.id).length) return 0;
  if (!bk.cinemaId || !bk.date || !shows(bk.filmId, bk.cinemaId, bk.date).length) return 1;
  const s = bkShow();
  if (!s || s.soldOut) return 2;
  if (bkTickets() < 1) return 3;
  if (bk.seats.length !== bkTickets()) return 4;
  return 6;
}
const HINTS = ['Choose a film to continue.', 'Choose a cinema and a date.', 'Choose a showtime.', 'Add at least one ticket.', null, '', 'Fill in the required details.'];

function openBooking(opts = {}) {
  bkRecord = null;
  if (opts.showId) {
    const s = showById(opts.showId);
    if (s) {
      bk = { ...blank(), filmId: s.filmId, cinemaId: s.cinemaId, date: s.date, showId: s.id, step: 3 };
      const d = loadDraft();
      if (d && d.showId === s.id && d.adult + d.child > 0) { bk.adult = d.adult; bk.child = d.child; bk.seats = d.seats; }
    }
  } else if (opts.filmId) {
    const d = loadDraft();
    if (d && d.filmId === opts.filmId && d.step > 0) bk = d;
    else bk = { ...blank(), filmId: opts.filmId, step: 1 };
  } else {
    bk = loadDraft() || blank();
  }
  if (bk.step > reachable()) bk.step = reachable();
  seatSize = null;
  renderBooking(true);
  openDialog($('#booking'), $('#bk-body'));
}
function goStep(i) {
  if (i < 0) { closeDialog($('#booking')); return; }
  bk.step = Math.max(0, Math.min(i, 7));
  hideToast();
  saveDraft();
  renderBooking(true);
}

function renderBooking(stepChanged) {
  const f = film(bk.filmId);
  const s = bkShow();
  const done = bk.step === 7;
  const rec = bkRecord;
  // header
  const hf = rec ? film(rec.filmId) : f;
  $('#bk-film').innerHTML = hf ? `<img src="${poster(hf, 500)}" alt="" width="36" height="54"><div><b>${esc(hf.title)}</b><span>${rec ? esc(`${fmtDate(rec.date)} · ${rec.time} · ${cinema(rec.cinemaId).name}`) : s ? esc(`${cinema(s.cinemaId).name} · ${fmtDate(s.date)} · ${s.time} · ${s.screen.name}`) : esc(hf.genres.join(' / ') + ' · ' + runtime(hf.runtime))}</span></div>` : '<div><b>Book tickets</b><span>Demo booking · no payment taken</span></div>';
  $('#bk-reset').hidden = done || bk.step === 0;
  const max = reachable();
  $('#bk-steps').innerHTML = STEPS.map((l, i) => {
    const cls = i === bk.step ? 'is-current' : (i < bk.step || (i <= max && !done)) ? 'is-done' : '';
    const can = !done && i !== bk.step && i <= max && i < 7;
    return `<li class="${cls}"><button type="button" data-step="${i}" ${can ? '' : 'disabled'} ${i === bk.step ? 'aria-current="step"' : ''}><span>${pad(i + 1)}</span>${l}</button></li>`;
  }).join('');
  $('#bk-steps-m').innerHTML = `<span>Step <b>${bk.step + 1}</b> of 8 · <b>${STEPS[bk.step]}</b></span><i><b style="width:${(bk.step + 1) / 8 * 100}%"></b></i>`;
  // body
  const body = $('#bk-body');
  const R = [stepFilm, stepWhere, stepTime, stepTickets, stepSeats, stepReview, stepDetails, stepDone][bk.step];
  body.innerHTML = R();
  if (bk.step === 4) mountSeatMap();
  if (stepChanged) {
    body.scrollTop = 0;
    const h = body.querySelector('.bk-h,.confirm__h');
    if (h && stack.includes($('#booking'))) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  renderFoot();
}

function renderFoot() {
  const s = bkShow();
  const done = bk.step === 7;
  const sum = $('#bk-sum');
  if (done && bkRecord) {
    sum.innerHTML = `<b>${esc(bkRecord.ref)}</b><span>Demo booking reference · not a ticket</span>`;
  } else if (s && bkTickets()) {
    const p = priceFor(s, bk.adult, bk.child, bk.seats);
    sum.innerHTML = `<b>${money(p.total)}</b><span>${bkTickets()} ${bkTickets() === 1 ? 'ticket' : 'tickets'}${bk.seats.length ? ' · ' + bk.seats.join(' ') : ''} · demo total</span>`;
  } else if (s) {
    sum.innerHTML = `<b>${s.time}</b><span>${esc(cinema(s.cinemaId).name)} · ${esc(fmtDate(s.date))} · ${esc(s.screen.name)}</span>`;
  } else {
    sum.innerHTML = `<b>${esc(STEPS[bk.step])}</b><span>Demo booking · no payment taken</span>`;
  }
  const next = $('#bk-next'), back = $('#bk-back');
  back.hidden = done;
  back.textContent = bk.step === 0 ? 'Close' : 'Back';
  if (done) { next.textContent = 'Book another film'; next.disabled = false; $('#bk-hint').textContent = ''; return; }
  next.textContent = bk.step === 6 ? 'Confirm demo booking' : bk.step === 5 ? 'Continue to details' : 'Continue';
  const ok = bk.step === 6 || reachable() > bk.step;
  next.setAttribute('aria-disabled', String(!ok));
  next.classList.toggle('is-blocked', !ok);
  let hint = ok ? '' : HINTS[bk.step] || '';
  if (bk.step === 4 && !ok) { const left = bkTickets() - bk.seats.length; hint = left > 0 ? `Choose ${left} more ${left === 1 ? 'seat' : 'seats'}.` : `Remove ${-left} ${-left === 1 ? 'seat' : 'seats'}.`; }
  $('#bk-hint').textContent = hint;
}

/* ---- step renderers ---- */
function stepFilm() {
  const avail = bookableFilms();
  const later = DATA.films.filter(f => !avail.includes(f));
  return `<h3 class="bk-h">Choose a film</h3><p class="bk-sub">All films are fictional. Showtimes are generated demo data for the next seven days.</p>
  <div class="opt-grid" role="radiogroup" aria-label="Films">${avail.map(f => `
    <button type="button" class="opt film-opt" role="radio" aria-checked="${bk.filmId === f.id}" data-pick-film="${f.id}">
      <img src="${poster(f, 500)}" alt="" width="56" height="84" loading="lazy">
      <span style="display:grid;gap:6px"><span class="opt__title">${esc(f.title)}</span><span class="opt__meta">${esc(f.rating)} · ${esc(f.genres.join(' / '))} · ${runtime(f.runtime)}</span>${isReleased(f) ? '' : `<span class="opt__meta" style="color:var(--crimson-hi)">Opens ${esc(fmtDate(f.release))} · advance demo booking</span>`}</span>
    </button>`).join('')}</div>
  ${later.length ? `<p class="bk-label">Coming later</p><div class="opt-grid">${later.map(f => `<div class="opt film-opt" aria-disabled="true" style="opacity:.5"><img src="${poster(f, 500)}" alt="" width="56" height="84" loading="lazy"><span style="display:grid;gap:6px"><span class="opt__title">${esc(f.title)}</span><span class="opt__meta">From ${esc(fmtDate(f.release, { day: 'numeric', month: 'short', year: 'numeric' }))} · booking not open</span></span></div>`).join('')}</div>` : ''}`;
}

function stepWhere() {
  const f = film(bk.filmId);
  const week = days();
  const cinemaCards = DATA.cinemas.map(c => {
    const plays = f.cinemas.includes(c.id) && week.some(k => shows(f.id, c.id, k).length);
    const onDate = bk.date ? shows(f.id, c.id, bk.date).length : week.reduce((n, k) => n + shows(f.id, c.id, k).length, 0);
    const meta = !plays ? 'Not showing this film' : bk.date ? (onDate ? `${onDate} ${onDate === 1 ? 'show' : 'shows'} on ${fmtDate(bk.date)}` : `No shows on ${fmtDate(bk.date)}`) : `${onDate} shows this week`;
    return `<button type="button" class="opt" role="radio" aria-checked="${bk.cinemaId === c.id}" data-pick-cinema="${c.id}" ${plays ? '' : 'disabled'}>
      <span class="opt__title">${esc(c.name)}</span><span class="opt__sub">${esc(c.area)} · demo venue</span>
      <span class="opt__meta">${c.screens.map(x => DATA.formats[x.type].name).filter((v, i, a) => a.indexOf(v) === i).join(' · ')}</span>
      <span class="opt__meta" style="color:${plays && (onDate || !bk.date) ? 'var(--ivory)' : 'var(--ivory-3)'}">${esc(meta)}</span></button>`;
  }).join('');
  const dateBtns = week.map(k => {
    const n = bk.cinemaId ? shows(f.id, bk.cinemaId, k).length : DATA.cinemas.reduce((m, c) => m + shows(f.id, c.id, k).length, 0);
    const d = parseKey(k);
    return `<button type="button" class="date-btn" role="radio" aria-checked="${bk.date === k}" data-pick-date="${k}" ${n ? '' : 'disabled'} aria-label="${esc(fmtLong(k))}, ${n ? n + (n === 1 ? ' show' : ' shows') : 'no shows'}">
      <small>${k === todayKey() ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${d.getDate()}</b><span>${n ? `${n} ${n === 1 ? 'show' : 'shows'}` : 'None'}</span></button>`;
  }).join('');
  let preview = '';
  if (bk.cinemaId && bk.date) {
    const list = shows(f.id, bk.cinemaId, bk.date);
    preview = list.length ? `<p class="bk-label">Times at ${esc(cinema(bk.cinemaId).name)} · ${esc(fmtDate(bk.date))}</p><div class="preview-times">${list.map(s => `<button type="button" class="time-chip" data-pick-show="${esc(s.id)}" ${s.soldOut ? 'disabled' : ''}>${s.time}${s.soldOut ? ' · sold out' : ''}</button>`).join('')}</div><p class="bk-note">Pick a time here or continue to compare screens and prices.</p>`
      : `<div class="bk-empty" style="margin-top:20px"><b>No more demo screenings at ${esc(cinema(bk.cinemaId).name)} on ${esc(fmtDate(bk.date))}.</b><span>Try another date or cinema.</span></div>`;
  }
  return `<h3 class="bk-h">Cinema &amp; date</h3><p class="bk-sub">Three fictional NOIRÉ venues. Times already started today are hidden.</p>
    <p class="bk-label">Cinema</p><div class="opt-grid" role="radiogroup" aria-label="Cinemas">${cinemaCards}</div>
    <p class="bk-label">Date <span class="fineprint">Next 7 days</span></p><div class="dates" role="radiogroup" aria-label="Dates">${dateBtns}</div>${preview}`;
}

function stepTime() {
  const f = film(bk.filmId);
  const list = shows(f.id, bk.cinemaId, bk.date);
  const groups = {};
  list.forEach(s => { (groups[s.screen.id] = groups[s.screen.id] || { screen: s.screen, list: [] }).list.push(s); });
  const s = bkShow();
  const html = Object.values(groups).map(g => {
    const fm = DATA.formats[g.screen.type];
    return `<section class="show-group"><div class="show-group__head"><h3>${esc(fm.name)} · ${esc(g.screen.name)}</h3><p>${esc(fm.blurb)} · ${LAYOUTS[g.screen.type].count} seats</p></div>
      <div class="times" role="radiogroup" aria-label="${esc(fm.name)} showtimes">${g.list.map(x => {
        const left = x.soldOut ? 0 : seatsLeft(x);
        const low = left > 0 && left < LAYOUTS[x.screen.type].count * 0.25;
        return `<button type="button" class="time-btn" role="radio" aria-checked="${bk.showId === x.id}" data-pick-show="${esc(x.id)}" ${x.soldOut ? 'disabled' : ''} aria-label="${x.time}, ${esc(fm.name)} ${esc(g.screen.name)}, ${x.soldOut ? 'sold out' : left + ' seats left'}"><b>${x.time}</b><span class="${low ? 'is-low' : ''}">${x.soldOut ? 'Sold out' : low ? `${left} left` : `${left} seats`}</span></button>`;
      }).join('')}</div></section>`;
  }).join('');
  let detail = '';
  if (s) {
    const fm = DATA.formats[s.screen.type];
    const p = s.screen.type === 'salon' ? DATA.prices.salon : DATA.prices.standard;
    const ends = fromMin(s.mins + 20 + f.runtime);
    detail = `<div class="show-detail" aria-live="polite"><div style="display:grid;gap:12px"><h3>${s.time} · ${esc(s.screen.name)}</h3>
      <dl class="kv"><dt>Cinema</dt><dd>${esc(cinema(s.cinemaId).name)}</dd><dt>Date</dt><dd>${esc(fmtLong(s.date))}</dd><dt>Screen</dt><dd>${esc(s.screen.name)} · ${esc(fm.name)}</dd><dt>Format</dt><dd>${esc(fm.blurb)}</dd><dt>Ends approx.</dt><dd>${ends} (20 min of trailers)</dd></dl></div>
      <div><p class="bk-label" style="margin-top:0">Demo ticket prices</p><table class="price-table"><tbody>
        <tr><td>Adult</td><td>${money(p.adult)}</td></tr>
        <tr><td>Child (under 14)</td><td>${DATA.childRatings.includes(f.rating) ? money(p.child) : 'Not available, ' + esc(f.rating)}</td></tr>
        ${s.screen.type === 'salon' ? '<tr><td>Recliner pairs</td><td>Included</td></tr>' : `<tr><td>Prime seat upgrade</td><td>+ ${money(DATA.prices.upgrade.prime)}</td></tr>${s.screen.type === 'grand' ? `<tr><td>Recliner upgrade</td><td>+ ${money(DATA.prices.upgrade.recliner)}</td></tr>` : ''}`}
      </tbody></table><p class="fineprint" style="margin-top:10px">Illustrative prices · no booking fee in this demo</p></div></div>`;
  }
  return `<h3 class="bk-h">Choose a showtime</h3><p class="bk-sub">${esc(f.title)} at ${esc(cinema(bk.cinemaId).name)} on ${esc(fmtLong(bk.date))}.</p>${html || '<div class="bk-empty">No times left on this date. Go back and pick another day.</div>'}${detail}`;
}

function stepTickets() {
  const f = film(bk.filmId), s = bkShow();
  const p = s.screen.type === 'salon' ? DATA.prices.salon : DATA.prices.standard;
  const childOk = DATA.childRatings.includes(f.rating);
  const row = (type, label, sub, price, off) => `<div class="qty-row ${off ? 'is-off' : ''}"><div><h3 id="q-${type}">${label}</h3><p>${sub}</p></div>
    <div class="stepper" role="group" aria-labelledby="q-${type}"><button type="button" data-qty="${type}" data-d="-1" aria-label="Remove one ${label.toLowerCase()} ticket" ${off || !bk[type] ? 'disabled' : ''}>−</button><output aria-live="polite">${bk[type]}</output><button type="button" data-qty="${type}" data-d="1" aria-label="Add one ${label.toLowerCase()} ticket" ${off || bkTickets() >= DATA.maxTickets ? 'disabled' : ''}>+</button></div></div>`;
  return `<h3 class="bk-h">How many tickets?</h3><p class="bk-sub">${esc(s.time)} · ${esc(s.screen.name)} · ${esc(DATA.formats[s.screen.type].name)}. Up to ${DATA.maxTickets} tickets per demo booking.</p>
  <div class="qty">${row('adult', 'Adult', `Ages 14 and over · ${money(p.adult)}`, p.adult, false)}
  ${row('child', 'Child', childOk ? `Ages 3–13 · ${money(p.child)}` : `Not offered for ${esc(f.rating)} films (demo rule)`, p.child, !childOk)}
  <div class="qty-total"><span>Total tickets</span><b>${bkTickets()}</b></div></div>
  <p class="bk-note">Seat upgrades (Prime, Recliner) are added when you pick seats.${bk.seats.length ? ' Your chosen seats are kept where possible.' : ''}</p>`;
}

function stepSeats() {
  const s = bkShow();
  const type = s.screen.type;
  const legend = [['', 'Classic'], ['z-prime', 'Prime'], ...(type !== 'studio' ? [['z-recliner', 'Recliner']] : []), ['is-selected', 'Your seat'], ['is-taken', 'Unavailable'], ...(type !== 'salon' ? [['is-wheel', 'Wheelchair space']] : [])];
  const up = DATA.prices.upgrade;
  return `<h3 class="bk-h">Choose your seats</h3><p class="bk-sub">${esc(s.screen.name)} · ${esc(DATA.formats[s.screen.type].name)}. The screen is at the top. Unavailable seats are demo data, not live inventory.</p>
  <div class="seat-top"><p class="seat-count" id="seat-count"></p>
    <div class="seat-tools"><button type="button" class="btn btn--ghost btn--sm" data-best>Best available</button>
    <button type="button" class="icon-btn" data-zoom="-1" aria-label="Zoom out of seat map">−</button><button type="button" class="icon-btn" data-zoom="0" aria-label="Fit seat map to width" style="font-size:.7rem">FIT</button><button type="button" class="icon-btn" data-zoom="1" aria-label="Zoom in to seat map">+</button></div></div>
  <ul class="legend" aria-label="Seat legend">${legend.map(([c, l]) => `<li><span class="seat ${c}" aria-hidden="true"></span>${l}</li>`).join('')}</ul>
  <div class="seatmap-wrap" id="seatmap-wrap"><div class="seatmap" id="seatmap" role="group" aria-label="Seat map for ${esc(s.screen.name)}. Use arrow keys to move between seats and Enter to select."></div></div>
  <p class="seat-scroll-hint">Swipe sideways to see the whole row</p>
  <div class="picked" id="picked"></div>
  <p class="seat-zones">${type === 'salon' ? 'All Salon seats are recliners, included in the ticket price.' : `Prime seats +${money(up.prime)} each${type === 'grand' ? ` · Recliners +${money(up.recliner)} each` : ''} · Classic seats included`}</p>`;
}

function mountSeatMap() {
  const s = bkShow();
  const layout = LAYOUTS[s.screen.type];
  const taken = takenSeats(s);
  bk.seats = bk.seats.filter(id => layout.byId.has(id) && !taken.has(id));
  const first = bk.seats[0] || layout.seats.find(x => !taken.has(x.id))?.id;
  const zoneName = { classic: 'Classic', prime: 'Prime', recliner: 'Recliner' };
  const seatBtn = x => {
    const t = taken.has(x.id), sel = bk.seats.includes(x.id);
    const label = `Row ${x.row}, seat ${x.n}, ${zoneName[x.zone]}${x.wheel ? ', wheelchair space' : ''}, ${t ? 'unavailable' : sel ? 'selected' : 'available'}`;
    return `<button type="button" class="seat z-${x.zone}${x.wheel ? ' is-wheel' : ''}${t ? ' is-taken' : ''}${sel ? ' is-selected' : ''}" data-seat="${x.id}" aria-label="${label}" aria-pressed="${sel}"${t ? ' aria-disabled="true"' : ''} tabindex="${x.id === first ? 0 : -1}"><span class="seat__n">${x.n}</span></button>`;
  };
  $('#seatmap').innerHTML = `<div class="screen" aria-hidden="true"><svg viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M4 34 Q200 -6 396 34"/></svg><span>Screen</span></div>` +
    layout.rows.map(r => `<div class="srow${r.gap ? ' is-gap' : ''}" role="group" aria-label="Row ${r.r}"><span class="rlabel" aria-hidden="true">${r.r}</span>${r.blocks.map(b => `<div class="sblock">${b.map(seatBtn).join('')}</div>`).join('<span class="aisle" aria-hidden="true"></span>')}<span class="rlabel" aria-hidden="true">${r.r}</span></div>`).join('');
  applySeatSize();
  updateSeatUI();
  const wrap = $('#seatmap-wrap');
  if (wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2;
}

function seatUnits(type) {
  const r = LAYOUTS[type].rows.reduce((best, row) => {
    const seats = row.blocks.flat();
    const units = seats.reduce((u, x) => u + (x.zone === 'recliner' && type === 'grand' || x.zone === 'recliner' ? 1.5 : 1), 0) + (row.blocks.length - 1) * 0.8 + 1.8;
    const gaps = seats.length + row.blocks.length + 1;
    return units > best.units ? { units, gaps } : best;
  }, { units: 0, gaps: 0 });
  return r;
}
function applySeatSize() {
  const wrap = $('#seatmap-wrap'), map = $('#seatmap'); if (!wrap || !map) return;
  const s = bkShow(); const { units, gaps } = seatUnits(s.screen.type);
  const avail = wrap.clientWidth - 32;
  const fit = Math.floor((avail - gaps * 4) / units);
  let size = seatSize ?? (fit >= 20 ? Math.min(fit, 32) : 28);
  size = Math.max(12, Math.min(size, 44));
  map.style.setProperty('--s', size + 'px');
  map.classList.toggle('is-tiny', size < 20);
  map.dataset.fit = fit;
  requestAnimationFrame(() => wrap.classList.toggle('is-overflow', wrap.scrollWidth > wrap.clientWidth + 2));
}

function updateSeatUI() {
  const need = bkTickets();
  const map = $('#seatmap'); if (!map) return;
  $$('.seat', map).forEach(b => {
    const sel = bk.seats.includes(b.dataset.seat);
    b.classList.toggle('is-selected', sel);
    b.setAttribute('aria-pressed', sel);
    if (!b.classList.contains('is-taken')) b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/(available|selected)$/, sel ? 'selected' : 'available'));
  });
  $('#seat-count').innerHTML = `<b>${bk.seats.length}</b> of ${need} ${need === 1 ? 'seat' : 'seats'} chosen`;
  $('#picked').innerHTML = bk.seats.length ? `<span class="picked__label">Your seats</span>${bk.seats.map(id => `<button type="button" data-unpick="${id}" aria-label="Remove seat ${id}">${id}</button>`).join('')}` : '<span class="picked__label">Tap a seat to choose it</span>';
  renderFoot();
  saveDraft();
}

function toggleSeat(id, btn) {
  const s = bkShow(); const taken = takenSeats(s);
  const need = bkTickets();
  if (taken.has(id)) { bump(btn); toast(`Seat ${id} is unavailable in this demo screening.`); return; }
  const i = bk.seats.indexOf(id);
  if (i >= 0) { bk.seats.splice(i, 1); announce(`Seat ${id} removed. ${bk.seats.length} of ${need} chosen.`); }
  else if (bk.seats.length >= need) { bump(btn); toast(`You’ve chosen ${need} of ${need} ${need === 1 ? 'seat' : 'seats'}. Remove one to pick another.`); return; }
  else { bk.seats.push(id); sortSeats(); announce(`Seat ${id} selected. ${bk.seats.length} of ${need} chosen.`); }
  updateSeatUI();
}
function sortSeats() { bk.seats.sort((a, b) => a[0] === b[0] ? parseInt(a.slice(1)) - parseInt(b.slice(1)) : a.localeCompare(b)); }
function bump(btn) { if (!btn) return; btn.classList.remove('is-bump'); void btn.offsetWidth; btn.classList.add('is-bump'); }

function bestAvailable() {
  const s = bkShow(); const layout = LAYOUTS[s.screen.type]; const taken = takenSeats(s);
  const need = bkTickets();
  const ideal = (layout.rows.length - 1) * 0.6;
  let best = null;
  layout.rows.forEach((row, ri) => {
    row.blocks.forEach(block => {
      for (let st = 0; st + need <= block.length; st++) {
        const run = block.slice(st, st + need);
        if (run.some(x => taken.has(x.id) || x.wheel)) continue;
        const flat = row.blocks.flat();
        const mid = (flat.indexOf(run[0]) + flat.indexOf(run[run.length - 1])) / 2;
        const score = Math.abs(ri - ideal) * 1.4 + Math.abs(mid - (flat.length - 1) / 2) * 0.5 + (run[0].zone === 'recliner' && s.screen.type !== 'salon' ? 2 : 0);
        if (!best || score < best.score) best = { score, ids: run.map(x => x.id) };
      }
    });
  });
  if (!best) { toast(`No ${need} seats together in one block. Choose seats individually.`); return; }
  bk.seats = best.ids; sortSeats();
  updateSeatUI();
  announce(`Best available: ${bk.seats.join(', ')}.`);
  const el = $(`[data-seat="${bk.seats[0]}"]`); el?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function seatKeys(e) {
  const cur = e.target.closest('.seat'); if (!cur) return;
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
  if (!keys.includes(e.key)) return;
  e.preventDefault();
  const rows = $$('.srow', $('#seatmap')).map(r => $$('.seat', r));
  const ri = rows.findIndex(r => r.includes(cur)); const si = rows[ri].indexOf(cur);
  let t = cur;
  if (e.key === 'ArrowLeft') t = rows[ri][si - 1] || cur;
  if (e.key === 'ArrowRight') t = rows[ri][si + 1] || cur;
  if (e.key === 'Home') t = rows[ri][0];
  if (e.key === 'End') t = rows[ri][rows[ri].length - 1];
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    const nr = rows[ri + (e.key === 'ArrowUp' ? -1 : 1)];
    if (nr) { const x = cur.getBoundingClientRect().left; t = nr.reduce((a, b) => Math.abs(b.getBoundingClientRect().left - x) < Math.abs(a.getBoundingClientRect().left - x) ? b : a); }
  }
  cur.tabIndex = -1; t.tabIndex = 0; t.focus(); t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function stepReview() {
  const f = film(bk.filmId), s = bkShow();
  const p = priceFor(s, bk.adult, bk.child, bk.seats);
  const row = (k, v, step) => `<div><dt>${k}</dt><dd>${v}</dd>${step != null ? `<button type="button" class="edit" data-step="${step}">Edit<span class="sr-only"> ${k}</span></button>` : '<span></span>'}</div>`;
  return `<h3 class="bk-h">Review your booking</h3><p class="bk-sub">Check everything before adding your details. Nothing is reserved yet: this is a demo.</p>
  <div class="review"><div class="review-card"><header><img src="${poster(f, 500)}" alt="" width="72" height="108"><div><h3>${esc(f.title)}</h3>${metaLine(f)}</div></header>
    <dl class="rv">${row('Cinema', esc(cinema(s.cinemaId).name), 1)}${row('Date', esc(fmtLong(s.date)), 1)}${row('Showtime', `${s.time} (ends approx. ${fromMin(s.mins + 20 + f.runtime)})`, 2)}${row('Screen', `${esc(s.screen.name)} · ${esc(DATA.formats[s.screen.type].name)}`, 2)}${row('Tickets', [bk.adult && `${bk.adult} adult`, bk.child && `${bk.child} child`].filter(Boolean).join(', '), 3)}${row('Seats', `<b>${bk.seats.join(', ')}</b>`, 4)}</dl></div>
    <div class="review-card"><p class="bk-label" style="margin:0">Price breakdown</p>${priceTable(p)}
    <p class="honest"><strong>Demo only.</strong> No seats are held and no payment will be requested. Real seat holds and payments need a cinema ticketing backend.</p></div></div>`;
}
function priceTable(p) {
  return `<table class="price-table"><tbody>${p.lines.map(l => `<tr><td>${esc(l.label)} <span class="fineprint">@ ${money(l.each)}</span></td><td>${money(l.total)}</td></tr>`).join('')}<tr class="total"><td>Total (demo)</td><td>${money(p.total)}</td></tr></tbody></table>`;
}

function stepDetails() {
  const f = film(bk.filmId), s = bkShow();
  const p = priceFor(s, bk.adult, bk.child, bk.seats);
  const v = bkPersonal;
  return `<h3 class="bk-h">Your details</h3><p class="bk-sub">Used only to personalise the demo ticket stub. Nothing is sent anywhere; your email and phone are not stored.</p>
  <div class="review"><form class="form" id="bk-form" novalidate>
    <div class="err-summary" id="err-summary" hidden tabindex="-1"></div>
    <div class="field"><label for="f-name">Full name <i>*</i></label><input id="f-name" name="name" autocomplete="name" value="${esc(v.name)}" required aria-describedby="e-name"><p class="err" id="e-name"></p></div>
    <div class="field"><label for="f-email">Email <i>*</i></label><input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" value="${esc(v.email)}" required aria-describedby="e-email"><p class="err" id="e-email"></p></div>
    <div class="field"><label for="f-phone">Mobile number</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(v.phone)}" aria-describedby="h-phone e-phone"><p class="help" id="h-phone">Optional. Digits, spaces and + only.</p><p class="err" id="e-phone"></p></div>
    <label class="check"><input type="checkbox" id="f-ack" ${v.ack ? 'checked' : ''} aria-describedby="e-ack"><span>I understand this is a <strong>demonstration booking</strong>: no ticket is issued, no seat is reserved and no payment is taken.</span></label><p class="err" id="e-ack" style="font-size:.82rem;color:var(--crimson-hi)"></p>
    <p class="fineprint">No card details are collected in this demo.</p>
  </form>
  <div class="review-card"><header><img src="${poster(f, 500)}" alt="" width="72" height="108"><div><h3>${esc(f.title)}</h3><p class="opt__meta">${esc(cinema(s.cinemaId).name)} · ${esc(fmtDate(s.date))} · ${s.time}</p><p class="opt__meta">${esc(s.screen.name)} · Seats ${bk.seats.join(', ')}</p></div></header>${priceTable(p)}</div></div>`;
}

function validateDetails() {
  const f = $('#bk-form'); if (!f) return false;
  const name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), phone = $('#f-phone').value.trim(), ack = $('#f-ack').checked;
  bkPersonal = { name, email, phone, ack };
  const errs = [];
  const set = (id, msg, input) => { $('#' + id).textContent = msg || ''; if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (msg) errs.push([input || $('#f-ack'), msg]); };
  set('e-name', name.length < 2 ? 'Enter your full name.' : '', $('#f-name'));
  set('e-email', !email ? 'Enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Enter an email like name@example.com.' : '', $('#f-email'));
  set('e-phone', phone && !/^\+?[\d\s]{7,16}$/.test(phone) ? 'Use 7–16 digits, spaces or a leading +.' : '', $('#f-phone'));
  set('e-ack', ack ? '' : 'Please confirm you understand this is a demo.', null);
  const sum = $('#err-summary');
  if (errs.length) {
    sum.hidden = false;
    sum.innerHTML = `<strong>Please fix ${errs.length} ${errs.length === 1 ? 'thing' : 'things'}:</strong><ul>${errs.map(e => `<li>${esc(e[1])}</li>`).join('')}</ul>`;
    errs[0][0].focus();
    return false;
  }
  sum.hidden = true;
  return true;
}

function makeRef() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const r = new Uint32Array(6); (window.crypto || window.msCrypto).getRandomValues(r);
  const c = [...r].map(x => A[x % A.length]).join('');
  return `NC-${c.slice(0, 4)}-${c.slice(4)}`;
}
function confirmBooking() {
  const s = bkShow();
  if (!s || bk.seats.length !== bkTickets()) { toast('Something changed. Please re-check your seats.'); goStep(4); return; }
  const clash = bk.seats.filter(id => takenSeats(s).has(id));
  if (clash.length) { toast(`Seat ${clash.join(', ')} is no longer available in this demo.`); bk.seats = bk.seats.filter(id => !clash.includes(id)); goStep(4); return; }
  const p = priceFor(s, bk.adult, bk.child, bk.seats);
  const rec = { ref: makeRef(), filmId: bk.filmId, showId: s.id, cinemaId: s.cinemaId, date: s.date, time: s.time, screen: s.screen.name, format: DATA.formats[s.screen.type].name,
    adult: bk.adult, child: bk.child, seats: [...bk.seats], total: p.total, name: bkPersonal.name, bookedAt: new Date().toISOString() };
  store.addTicket(rec);
  store.del(DRAFT_KEY);
  bkRecord = rec;
  bkPersonal = { name: '', email: '', phone: '', ack: false };
  bk.step = 7;
  renderBooking(true);
  updateTicketCount();
  announce(`Demo booking confirmed. Reference ${rec.ref}.`);
}

function qrSVG(seed) {
  const N = 29, rng = rngFrom(hash(seed)), g = [];
  for (let y = 0; y < N; y++) { g[y] = []; for (let x = 0; x < N; x++) g[y][x] = rng() < 0.48; }
  const finder = (ox, oy) => { for (let y = -1; y < 8; y++) for (let x = -1; x < 8; x++) { const X = ox + x, Y = oy + y; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const edge = x === 0 || x === 6 || y === 0 || y === 6, core = x >= 2 && x <= 4 && y >= 2 && y <= 4; g[Y][X] = x >= 0 && x <= 6 && y >= 0 && y <= 6 && (edge || core); } };
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  for (let i = 8; i < N - 8; i++) { g[6][i] = i % 2 === 0; g[i][6] = i % 2 === 0; }
  let d = '';
  g.forEach((row, y) => row.forEach((on, x) => { if (on) d += `M${x} ${y}h1v1h-1z`; }));
  return `<svg viewBox="-2 -2 ${N + 4} ${N + 4}" role="img" aria-label="Decorative QR-style pattern. Not a scannable or valid ticket."><rect x="-2" y="-2" width="${N + 4}" height="${N + 4}" fill="#EFE7D8"/><path d="${d}" fill="#141216"/></svg>`;
}

function stubHTML(r) {
  const f = film(r.filmId);
  return `<article class="stub" aria-label="Demo ticket stub">
    <div class="stub__poster"><img src="${poster(f, 500)}" alt="Poster for ${esc(f.title)}" width="500" height="750"></div>
    <div class="stub__main"><p class="stub__brand">NOIRÉ</p><h3 class="stub__title">${esc(f.title)}</h3>
      <dl class="stub__grid"><div><dt>Date</dt><dd>${esc(fmtDate(r.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }))}</dd></div><div><dt>Time</dt><dd>${r.time}</dd></div>
      <div><dt>Cinema</dt><dd>${esc(cinema(r.cinemaId).name)}</dd></div><div><dt>Screen</dt><dd>${esc(r.screen)} · ${esc(r.format)}</dd></div>
      <div><dt>Tickets</dt><dd>${[r.adult && `${r.adult} adult`, r.child && `${r.child} child`].filter(Boolean).join(', ')}</dd></div><div><dt>Guest</dt><dd>${esc(r.name || '—')}</dd></div>
      <div style="grid-column:1/-1"><dt>Seats</dt><dd class="stub__seats">${r.seats.join(' · ')}</dd></div></dl></div>
    <div class="stub__side"><div class="stub__qr">${qrSVG(r.ref)}<span>DEMO</span></div><p class="stub__ref">${esc(r.ref)}</p><p class="stub__void">Not a valid ticket<br>Demo total ${money(r.total)}<br>No payment taken</p></div>
    <p class="stub__banner">Demonstration booking · not a real ticket · not valid for entry</p>
  </article>`;
}
function stepDone() {
  const r = bkRecord; if (!r) return '';
  return `<div class="confirm"><p class="confirm__kicker">Demo booking confirmed</p><h3 class="confirm__h">Enjoy the show${r.name ? ', ' + esc(r.name.split(' ')[0]) : ''}.</h3>
    ${stubHTML(r)}
    <p class="honest"><strong>This is a demonstration.</strong> No seats were reserved at a real cinema, no payment was processed and no ticket was issued. In this browser only, these seats now show as unavailable for this demo screening. A real cinema would need a booking backend for live seat inventory, payment processing and ticket issuance.</p>
    <div class="confirm__actions"><button class="btn btn--ghost btn--sm" type="button" data-print>Print stub</button><button class="btn btn--ghost btn--sm" type="button" data-open-tickets>My demo tickets</button></div></div>`;
}

/* ---- booking events ---- */
function initBooking() {
  const body = $('#bk-body');
  body.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t || t.disabled) return;
    const d = t.dataset;
    if (d.pickFilm) { if (bk.filmId !== d.pickFilm) bk = { ...blank(), filmId: d.pickFilm }; bk.step = 0; saveDraft(); renderBooking(false); goStep(1); return; }
    if (d.pickCinema) {
      if (bk.cinemaId !== d.pickCinema) { bk.cinemaId = d.pickCinema; bk.showId = null; bk.seats = []; }
      if (!bk.date || !shows(bk.filmId, bk.cinemaId, bk.date).length) bk.date = days().find(k => shows(bk.filmId, bk.cinemaId, k).length) || null;
      saveDraft(); renderBooking(false); $(`[data-pick-cinema="${d.pickCinema}"]`)?.focus(); return;
    }
    if (d.pickDate) { if (bk.date !== d.pickDate) { bk.date = d.pickDate; bk.showId = null; bk.seats = []; } saveDraft(); renderBooking(false); $(`[data-pick-date="${d.pickDate}"]`)?.focus(); return; }
    if (d.pickShow) {
      if (bk.showId !== d.pickShow) { bk.showId = d.pickShow; bk.seats = []; }
      if (bk.step === 1) { goStep(2); return; }
      saveDraft(); renderBooking(false); $(`[data-pick-show="${CSS.escape(d.pickShow)}"]`)?.focus(); return;
    }
    if (d.qty) {
      const f = film(bk.filmId);
      if (d.qty === 'child' && !DATA.childRatings.includes(f.rating)) return;
      const nv = Math.max(0, bk[d.qty] + Number(d.d));
      if (Number(d.d) > 0 && bkTickets() >= DATA.maxTickets) { toast(`Up to ${DATA.maxTickets} tickets per demo booking.`); return; }
      bk[d.qty] = nv;
      if (bk.seats.length > bkTickets()) { bk.seats = bk.seats.slice(0, bkTickets()); toast(`Seats trimmed to ${bkTickets()} to match your tickets.`); }
      saveDraft(); renderBooking(false); $(`[data-qty="${d.qty}"][data-d="${d.d}"]`)?.focus(); return;
    }
    if (t.classList.contains('seat')) { toggleSeat(t.dataset.seat, t); return; }
    if (d.unpick) { toggleSeat(d.unpick); return; }
    if ('best' in d) { bestAvailable(); return; }
    if (d.zoom != null) {
      const map = $('#seatmap'); const cur = parseFloat(getComputedStyle(map).getPropertyValue('--s'));
      seatSize = d.zoom === '0' ? Math.max(12, Number(map.dataset.fit)) : cur + Number(d.zoom) * 4;
      applySeatSize(); return;
    }
    if (d.step != null) { goStep(Number(d.step)); return; }
    if ('print' in d) { window.print(); return; }
  });
  body.addEventListener('keydown', e => { if (e.target.closest('#seatmap')) seatKeys(e); });
  body.addEventListener('submit', e => { e.preventDefault(); if (validateDetails()) confirmBooking(); });
  body.addEventListener('input', e => { if (e.target.closest('#bk-form')) { const el = e.target; if (el.getAttribute('aria-invalid') === 'true') validateField(el); } });
  body.addEventListener('focusout', e => { const el = e.target; if (el.closest && el.closest('#bk-form') && el.value) validateField(el); });
  $('#bk-steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b && !b.disabled) goStep(Number(b.dataset.step)); });
  $('#bk-back').addEventListener('click', () => { if (bk.step === 6) captureDetails(); goStep(bk.step - 1); });
  $('#bk-next').addEventListener('click', () => {
    if (bk.step === 7) { bkRecord = null; bk = blank(); renderBooking(true); return; }
    if (bk.step === 6) { if (validateDetails()) confirmBooking(); return; }
    if (reachable() > bk.step) { goStep(bk.step + 1); return; }
    toast($('#bk-hint').textContent || 'Complete this step to continue.');
    const focus = $('#bk-body [aria-checked="false"]:not([disabled]), #bk-body .seat:not(.is-taken), #bk-body .stepper button:not([disabled])');
    focus?.focus();
  });
  $('#bk-reset').addEventListener('click', () => { const fid = bk.filmId; store.del(DRAFT_KEY); bk = { ...blank(), filmId: fid, step: fid ? 1 : 0 }; renderBooking(true); toast('Booking restarted.'); });
  $('#booking').addEventListener('dialog:close', () => { if (bk.step === 6) captureDetails(); });
  window.addEventListener('resize', () => { if (bk.step === 4 && !$('#booking').hidden) applySeatSize(); });
}
function captureDetails() { if ($('#f-name')) bkPersonal = { name: $('#f-name').value, email: $('#f-email').value, phone: $('#f-phone').value, ack: $('#f-ack').checked }; }
function validateField(el) {
  const map = { 'f-name': () => el.value.trim().length < 2 ? 'Enter your full name.' : '', 'f-email': () => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()) ? 'Enter an email like name@example.com.' : '', 'f-phone': () => el.value.trim() && !/^\+?[\d\s]{7,16}$/.test(el.value.trim()) ? 'Use 7–16 digits, spaces or a leading +.' : '' };
  const fn = map[el.id]; if (!fn) return;
  const msg = fn(); const err = $('#e-' + el.id.slice(2)); if (err) err.textContent = msg; el.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

/* --------------------------------------------------------------------------
   9. MY DEMO TICKETS
   -------------------------------------------------------------------------- */
function updateTicketCount() {
  const n = store.tickets().length;
  $$('.nav__count').forEach(c => { c.hidden = !n; c.textContent = n; });
}
function openTickets() {
  const list = store.tickets();
  $('#td-body').innerHTML = `<div class="td"><p class="eyebrow"><span class="bar"></span>Stored in this browser only</p><h2 id="td-title">My demo tickets</h2>
    ${list.length ? list.map((r, i) => { const f = film(r.filmId); if (!f) return ''; return `<article class="td-item"><img src="${poster(f, 500)}" alt="" width="64" height="96"><div style="display:grid;gap:4px"><h3>${esc(f.title)}</h3><p>${esc(fmtDate(r.date))} · ${r.time} · ${esc(cinema(r.cinemaId).name)} · ${esc(r.screen)}</p><p>Seats ${r.seats.join(', ')}</p><p class="ref">${esc(r.ref)} · demo</p><div><button class="link" type="button" data-stub="${i}">View stub</button></div></div></article>`; }).join('')
    : '<div class="bk-empty"><b>No demo bookings yet.</b><span>Book a film to see your demo stub here.</span><button class="btn btn--primary btn--sm" type="button" data-book>Book Tickets</button></div>'}
    ${list.length ? '<button class="btn btn--ghost btn--sm" type="button" id="clear-demo">Clear all demo data</button>' : ''}
    <p class="fineprint">These are demonstration bookings: not tickets, not reservations.</p></div>`;
  openDialog($('#tickets-drawer'));
}
function initTickets() {
  $('#td-body').addEventListener('click', e => {
    const v = e.target.closest('[data-stub]');
    if (v) { const r = store.tickets()[Number(v.dataset.stub)]; if (!r) return; closeDialog($('#tickets-drawer')); bkRecord = r; bk = { ...blank(), step: 7 }; renderBooking(true); openDialog($('#booking'), $('#bk-body')); return; }
    if (e.target.closest('#clear-demo')) {
      if (!window.confirm('Remove all demo bookings and saved booking progress from this browser?')) return;
      store.del('noire.tickets.v1'); store.del(DRAFT_KEY); updateTicketCount(); openTickets(); toast('Demo data cleared.');
    }
  });
}

/* --------------------------------------------------------------------------
   10. GLOBAL WIRING: buttons anywhere on the page
   -------------------------------------------------------------------------- */
let dockWanted = false;
function initGlobal() {
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-book],[data-film],[data-teaser],[data-show],[data-open-tickets]');
    if (!el || el.disabled || el.closest('#bk-body .preview-times')) return;
    if (el.closest('#bk-body') && !el.matches('[data-open-tickets]')) return;
    const d = el.dataset;
    const inMenu = el.closest('#menu'); if (inMenu) closeMenu();
    if ('openTickets' in d) { e.preventDefault(); if (el.closest('#booking')) closeDialog($('#booking')); openTickets(); return; }
    if (d.show) { e.preventDefault(); closeAllDrawers(); openBooking({ showId: d.show }); return; }
    if (d.teaser) { e.preventDefault(); openTeaser(d.teaser); return; }
    if (d.film) { e.preventDefault(); openFilm(d.film); return; }
    if ('book' in d) { e.preventDefault(); closeAllDrawers(); openBooking(d.book ? { filmId: d.book } : {}); }
  });
  // anchor links: smooth scroll via Lenis when present
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault(); closeMenu();
    if (lenis) lenis.scrollTo(t, { offset: id === '#top' ? 0 : -60, duration: 1.4 });
    else t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
    if (id !== '#top') { t.setAttribute('tabindex', '-1'); setTimeout(() => t.focus({ preventScroll: true }), REDUCED ? 0 : 900); }
  });
}
function closeAllDrawers() { ['#film-drawer', '#tickets-drawer'].forEach(s => { const d = $(s); if (stack.includes(d)) closeDialog(d); }); }

/* nav, menu, dock */
function closeMenu() { const m = $('#menu'), b = $('.nav__menu'); if (m.hidden) return; m.hidden = true; b.setAttribute('aria-expanded', 'false'); $('.sr-only', b).textContent = 'Open menu'; document.body.classList.remove('is-locked'); lenis?.start(); }
function initNav() {
  const nav = $('#nav'), btn = $('.nav__menu'), menu = $('#menu');
  btn.addEventListener('click', () => {
    if (!menu.hidden) { closeMenu(); return; }
    menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); $('.sr-only', btn).textContent = 'Close menu';
    document.body.classList.add('is-locked'); lenis?.stop();
    $('a', menu).focus();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); btn.focus(); } });
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40);
    nav.classList.toggle('is-hidden', y > 700 && y > last + 4 && menu.hidden && !stack.length);
    if (y < last - 4) nav.classList.remove('is-hidden');
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // active link
  const links = $$('.nav__links a');
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['showing', 'premieres', 'house', 'discover'].forEach(id => io.observe($('#' + id)));
  // mobile dock: visible after the hero, hidden at the finale
  const vis = { hero: true, finale: false };
  const dio = new IntersectionObserver(es => { es.forEach(en => { vis[en.target.id === 'top' ? 'hero' : 'finale'] = en.isIntersecting; }); dockWanted = !vis.hero && !vis.finale; $('#dock').classList.toggle('is-on', dockWanted && !stack.length); });
  dio.observe($('#top')); dio.observe($('#finale'));
}

/* house: scene index drives the sticky image (works without GSAP) */
function initHouse() {
  const imgs = $$('.house__frame img'), idx = $('#house-idx');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const i = Number(en.target.dataset.scene);
    $$('.scene').forEach(s => s.classList.toggle('is-active', s === en.target));
    imgs.forEach((im, j) => im.classList.toggle('is-active', j === i));
    idx.textContent = pad(i + 1);
  }), { rootMargin: '-45% 0px -45% 0px' });
  $$('.scene').forEach(s => io.observe(s));
}

/* --------------------------------------------------------------------------
   11. MOTION: GSAP + ScrollTrigger + Lenis (skipped for reduced motion)
   -------------------------------------------------------------------------- */
const root = document.documentElement;
function motionOK() { return !!window.gsap && !!window.ScrollTrigger && root.classList.contains('motion') && !REDUCED; }

function runLeader(done) {
  const L = $('#leader');
  if (!root.classList.contains('has-leader')) { done(); return; }
  try { sessionStorage.setItem('noire.leader', '1'); } catch (e) { /* ignore */ }
  const num = $('.leader__num', L);
  let n = 3, finished = false;
  const finish = () => { if (finished) return; finished = true; clearInterval(t); L.classList.add('is-done'); setTimeout(() => root.classList.remove('has-leader'), 550); done(); };
  const t = setInterval(() => { n -= 1; if (n < 1) { finish(); return; } num.textContent = n; }, 520);
  $('.leader__skip', L).addEventListener('click', finish);
  L.addEventListener('click', finish);
  window.addEventListener('keydown', finish, { once: true });
}

function heroIntro() {
  if (!motionOK()) return;
  const mobile = window.matchMedia('(max-width: 700px)').matches;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: heroScroll });
  tl.to('.letterbox--top', { height: mobile ? 0 : '9vh', duration: 1.5, ease: 'expo.inOut' })
    .to('.letterbox--bottom', { height: 0, duration: 1.5, ease: 'expo.inOut' }, '<')
    .fromTo('.hero__media img', { scale: 1.18 }, { scale: 1.04, duration: 3, ease: 'power2.out' }, '<')
    .to('.hero__eyebrow', { opacity: 1, duration: 0.8 }, '-=1.1')
    .fromTo('.hero__title .line > span', { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.3, stagger: 0.13 }, '-=0.9')
    .to('.hero__lede', { opacity: 1, duration: 0.9 }, '-=0.8')
    .to('.hero__ctas', { opacity: 1, duration: 0.9 }, '-=0.7')
    .to(['.hero__tonight', '.demo-tag'], { opacity: 1, duration: 0.9 }, '-=0.6');
}
function heroScroll() {
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__content', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger: st });
  gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { ...st } });
  // "shutter": the letterbox closes as the opening titles leave
  gsap.to(['.letterbox--top', '.letterbox--bottom'], { height: '50vh', ease: 'power1.in', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
}

function scrollMotion() {
  if (!motionOK()) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Flip) gsap.registerPlugin(Flip);
  // section heads
  $$('.sec-head').forEach(h => {
    gsap.from($$('.eyebrow,.sec-title,.sec-lede', h), { y: 50, opacity: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 82%' } });
    gsap.fromTo($('.sec-num', h), { yPercent: 30 }, { yPercent: -40, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // masked image reveals
  $$('[data-mask]').forEach(m => {
    const wipeX = m.closest('.prem');
    const from = wipeX ? (m.closest('.prem:nth-child(even)') ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)') : 'inset(100% 0% 0% 0%)';
    gsap.fromTo(m, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: m, start: 'top 85%' } });
  });
  // feature parallax + body
  gsap.fromTo('.feature__media img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.feature', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.feature__body > *', { y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '.feature', start: 'top 60%' } });
  gsap.from('.feature__poster', { yPercent: 30, rotate: 8, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.feature', start: 'top 55%' } });
  // poster bill: layered parallax
  $$('.bill-card').forEach(c => {
    gsap.from($$('.bill-card__no,.bill-card__title,.meta,.bill-card__next,.bill-card__actions', c), { y: 24, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 80%' } });
    if (window.innerWidth > 900) gsap.to(c, { yPercent: -Number(c.dataset.speed || 0) * 12, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // premieres
  $$('.prem').forEach(p => {
    gsap.from($('.prem__body', p), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 70%' } });
    const po = $('.prem__poster', p); if (po) gsap.from(po, { y: 80, rotate: 0, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 65%' } });
  });
  // big screen: pinned via CSS sticky, scrubbed timeline
  const lines = $$('.bigscreen__lines li');
  const big = gsap.timeline({ scrollTrigger: { trigger: '.bigscreen', start: 'top top', end: 'bottom bottom', scrub: 0.8 } });
  big.fromTo('.bigscreen__frame', { clipPath: 'inset(28% 30% 28% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 3, ease: 'power2.inOut' }, 0)
    .fromTo('.bigscreen__frame img', { scale: 1.3 }, { scale: 1, duration: 3.4, ease: 'power1.out' }, 0)
    .fromTo(lines[0], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, 0.3).to(lines[0], { opacity: 0, y: -40, duration: 0.4 }, 1.2)
    .fromTo(lines[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, 1.5).to(lines[1], { opacity: 0, y: -40, duration: 0.4 }, 2.4)
    .fromTo(lines[2], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, 2.7)
    .to('.bigscreen__marks i', { opacity: 1, duration: 0.05, stagger: 0.12 }, 3.3).to('.bigscreen__marks i', { opacity: 0, duration: 0.05 }, 3.6)
    .to('.bigscreen__glow', { opacity: 1, duration: 0.6 }, 3.2)
    .to({}, { duration: 0.5 });
  // finale: credits roll and house lights
  gsap.fromTo('.finale__roll', { y: '30vh' }, { y: '-25vh', ease: 'none', scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.fromTo('.finale__bg img', { opacity: 0.15, scale: 1.1 }, { opacity: 0.6, scale: 1, ease: 'none', scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.finale__content > *', { y: 50, opacity: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.finale__content', start: 'top 85%' } });
  // discovery cards
  ScrollTrigger.batch('.card', { start: 'top 90%', once: true, onEnter: b => gsap.from(b, { y: 40, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' }) });
}

function initLenis() {
  if (!motionOK() || !window.Lenis) return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, prevent: n => !!n.closest?.('[data-lenis-prevent]') });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  root.classList.add('has-lenis');
}

/* projector dust in the hero beam */
function initDust() {
  if (!motionOK()) return;
  const c = $('.hero__dust'), ctx = c.getContext('2d');
  let w, h, parts = [], run = true, raf;
  const size = () => { const r = c.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1); w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); parts = Array.from({ length: Math.min(70, Math.round(w * h / 22000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3, vx: (Math.random() - 0.5) * 0.12, vy: -Math.random() * 0.15 - 0.03, a: Math.random() * 0.5 + 0.15 })); };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
      const beam = Math.max(0, 1 - Math.abs((p.x / w) - (0.62 + (p.y / h) * 0.25)) * 3);
      ctx.globalAlpha = p.a * (0.25 + beam); ctx.fillStyle = '#EFE7D8'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    });
    if (run) raf = requestAnimationFrame(draw);
  };
  size(); draw();
  window.addEventListener('resize', size);
  new IntersectionObserver(([en]) => { run = en.isIntersecting && !document.hidden; cancelAnimationFrame(raf); if (run) draw(); }).observe($('.hero'));
}

/* --------------------------------------------------------------------------
   12. INIT
   -------------------------------------------------------------------------- */
function init() {
  if (!window.gsap && root.classList.contains('motion')) { root.classList.remove('motion'); root.classList.add('no-motion'); }
  if (!root.classList.contains('motion')) root.classList.add('no-motion');
  renderTonight(); renderFeature(); renderBill(); renderPremieres(); initDiscover();
  initGlobal(); initNav(); initHouse(); initBooking(); initTeaser(); initTickets(); updateTicketCount();
  setInterval(tickCountdowns, 30000);
  if (motionOK()) { gsap.registerPlugin(ScrollTrigger); initLenis(); scrollMotion(); initDust(); }
  runLeader(heroIntro);
  window.addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
