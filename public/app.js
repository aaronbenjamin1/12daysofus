const $ = (s) => document.querySelector(s);
const TZ = 'America/Los_Angeles';
const G = 'url(#gold)';
const F = `fill="${G}" stroke="none"`;

// Scrambled like a real advent calendar.
const ORDER = [7, 2, 11, 5, 9, 1, 12, 4, 8, 3, 10, 6];
const TONES = ['crimson', 'pine', 'ink'];
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

// ── Ornament artwork ─────────────────────────────────────

const rays = (n, f) => Array.from({ length: n }, (_, i) => f((i * 360) / n, i)).join('');
const starPts = (cx, cy, n, R, r) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * rad).toFixed(2)},${(cy + Math.sin(a) * rad).toFixed(2)}`;
  }).join(' ');
const hollyLeaf = 'M0 0Q3.2-1 5-3.6Q7.6-3 9-6.4Q11.6-4.2 13.4-6Q15-3 18 0Q15 3 13.4 6Q11.6 4.2 9 6.4Q7.6 3 5 3.6Q3.2 1 0 0ZM1.5 0H15';

const ICONS = {
  snowflake: rays(6, (a) => `<g transform="rotate(${a} 24 24)"><path d="M24 21V5M24 10l-4-4M24 10l4-4M24 16l-5.5-4.5M24 16l5.5-4.5"/><circle cx="24" cy="4" r="1.3" ${F}/></g>`) +
    `<polygon points="${starPts(24, 24, 6, 3.6, 1.8)}"/>`,
  star: `<polygon points="${starPts(24, 24, 8, 20, 8.5)}"/><polygon points="${starPts(24, 24, 4, 12, 3.6)}" ${F}/>` +
    rays(8, (a) => `<path transform="rotate(${a + 22.5} 24 24)" d="M24 2.5v2" opacity=".7"/>`),
  bauble: `<path d="M21.6 8.6a2.4 2.4 0 1 1 4.8 0"/><rect x="20.5" y="9" width="7" height="4.2" rx=".8"/><circle cx="24" cy="28" r="14.5"/>` +
    `<path d="M10.2 24.4c8.6 4 19 4 27.6 0M10.2 31.6c8.6 4 19 4 27.6 0"/><path d="M12 28l3 2 3-2 3 2 3-2 3 2 3-2 3 2 3-2" opacity=".85"/>` +
    `<path d="M16 20.5a11 11 0 0 1 6-4.6" opacity=".55"/><circle cx="24" cy="38.6" r="1.2" ${F}/>`,
  bell: `<path d="M24 10.5c-6 0-8.5 5-8.5 11V28L12 33.5h24L32.5 28v-6.5c0-6-2.5-11-8.5-11z"/><path d="M20.8 33.5a3.2 3.2 0 0 0 6.4 0"/>` +
    `<path d="M24 10.5V7.5"/><path d="M24 7.5c-3-3.5-8.2-3-6.6.6 1 1.8 4.6.2 6.6-.6zM24 7.5c3-3.5 8.2-3 6.6.6-1 1.8-4.6.2-6.6-.6z"/>` +
    `<path d="M15.5 27h17" opacity=".55"/><path d="M9 18.5c-1.6 2.2-1.6 5 0 7.2M39 18.5c1.6 2.2 1.6 5 0 7.2M5.5 16.5c-2.6 3.4-2.6 8 0 11.4M42.5 16.5c2.6 3.4 2.6 8 0 11.4" opacity=".6"/>`,
  holly: `<g transform="translate(24 27) rotate(-155)"><path d="${hollyLeaf}"/></g><g transform="translate(24 27) rotate(-25)"><path d="${hollyLeaf}"/></g>` +
    `<g transform="translate(24 27) rotate(-90) scale(.8)"><path d="${hollyLeaf}"/></g>` +
    `<circle cx="24" cy="29" r="2.8" ${F}/><circle cx="20.4" cy="32.6" r="2.8" ${F}/><circle cx="27.6" cy="32.6" r="2.8" ${F}/>`,
  candle: `<circle cx="24" cy="12" r="8" opacity=".3"/><rect x="18.5" y="20" width="11" height="19" rx="1.2"/><path d="M24 20v-2.6"/>` +
    `<path d="M24 17.4c-3.2-2.2-2.6-6.2 0-10 2.6 3.8 3.2 7.8 0 10z" ${F}/><path d="M21.6 20v5a1.2 1.2 0 0 0 2.4 0v-5"/>` +
    `<ellipse cx="24" cy="40.6" rx="10.5" ry="2.4"/><path d="M33 40.6h4.5a2.5 2.5 0 0 0 0-5H34"/>`,
  tree: `<path d="M24 8L17 17.5h4l-7 9h5l-8 11h26l-8-11h5l-7-9h4z"/><path d="M22 37.5V42h4v-4.5"/>` +
    `<polygon points="${starPts(24, 6, 5, 3.6, 1.5)}" ${F}/><path d="M19.6 21.6c3 1.8 6.2 1.6 9-1M15.6 31c5.2 2.4 11 2.2 16.4-1.6" opacity=".7"/>` +
    `<circle cx="20" cy="27" r="1" ${F}/><circle cx="28.5" cy="25" r="1" ${F}/><circle cx="24" cy="15" r="1" ${F}/>`,
  gift: `<rect x="11" y="22" width="26" height="17" rx="1"/><rect x="9" y="16.5" width="30" height="5.5" rx="1"/><path d="M24 16.5V39M11 30h26" opacity=".85"/>` +
    `<path d="M24 16.5c-2-5-9.5-8.4-10.6-4.4-1 3.6 6.2 4.4 10.6 4.4zM24 16.5c2-5 9.5-8.4 10.6-4.4 1 3.6-6.2 4.4-10.6 4.4z"/>`,
  wreath: rays(18, (a, i) => `<g transform="rotate(${a} 24 24)"><path d="M24 8.5q3.4 3 0 7q-3.4-4 0-7z"/>${i % 3 === 0 ? `<circle cx="27" cy="12.5" r="1.3" ${F}/>` : ''}</g>`) +
    `<path d="M24 38c-4.5-3.5-9-1.2-6.8 1.6 1.6 1.8 4.6.2 6.8-1.6zM24 38c4.5-3.5 9-1.2 6.8 1.6-1.6 1.8-4.6.2-6.8-1.6zM24 38l-3.4 7M24 38l3.4 7"/>`,
};
const ICON_SEQ = ['snowflake', 'bauble', 'holly', 'star', 'bell', 'candle', 'gift', 'tree'];
const svgIcon = (name, w = 1.3) =>
  `<svg viewBox="0 0 48 48" fill="none" stroke="${G}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
const LOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="#e9c977" stroke-width="1.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.3" fill="#e9c977" stroke="none"/></svg>`;
const DIVIDER = `<svg viewBox="0 0 220 16" fill="none" stroke="${G}" stroke-width="1" aria-hidden="true">` +
  `<defs><linearGradient id="gd" x1="0" x2="220" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#c9973a" stop-opacity="0"/><stop offset=".3" stop-color="#c9973a"/><stop offset=".7" stop-color="#c9973a"/><stop offset="1" stop-color="#c9973a" stop-opacity="0"/></linearGradient></defs>` +
  `<path d="M0 8h88M132 8h88" stroke="url(#gd)"/><path d="M94 8l4-4 4 4-4 4zM118 8l4-4 4 4-4 4z" stroke="#c9973a"/>` +
  `<polygon points="${starPts(110, 8, 4, 7, 2.2)}" fill="#c9973a" stroke="none"/></svg>`;
const CORNER = `<svg viewBox="0 0 54 54" fill="none" stroke="#b8893a" stroke-width="1.1" stroke-linecap="round" aria-hidden="true">` +
  `<path d="M2 52V16C2 8.3 8.3 2 16 2h36"/><path d="M8 52V20c0-6.6 5.4-12 12-12h32" opacity=".45"/>` +
  `<path d="M2 16c7.8 0 14 6.2 14 14 0-5.5 4.5-10 10-10M16 2c0 7.8 6.2 14 14 14-5.5 0-10 4.5-10 10" opacity=".8"/>` +
  `<circle cx="16" cy="16" r="2.2" fill="#b8893a" stroke="none"/></svg>`;
function sealSVG() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const n = 30;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = 44 + rnd() * 5;
    return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
  });
  let d = '';
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % n];
    const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    d += i === 0 ? `M${mid[0].toFixed(1)} ${mid[1].toFixed(1)}` : '';
    const nxt = pts[(i + 1) % n], nmid = [(nxt[0] + pts[(i + 2) % n][0]) / 2, (nxt[1] + pts[(i + 2) % n][1]) / 2];
    d += `Q${nxt[0].toFixed(1)} ${nxt[1].toFixed(1)} ${nmid[0].toFixed(1)} ${nmid[1].toFixed(1)}`;
  });
  return `<path d="${d}Z" fill="url(#wax)"/><circle cx="50" cy="50" r="33" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2.2"/>` +
    `<circle cx="50" cy="50" r="31" fill="none" stroke="rgba(255,150,150,.22)" stroke-width="1"/>` +
    rays(24, (a) => `<circle cx="50" cy="22.5" r=".9" fill="rgba(0,0,0,.25)" transform="rotate(${a} 50 50)"/>`) +
    `<ellipse cx="36" cy="30" rx="10" ry="5" fill="rgba(255,255,255,.12)" transform="rotate(-30 36 30)"/>`;
}

// ── State ────────────────────────────────────────────────

const state = { data: null, offset: 0, byDoor: {}, refreshing: false, card: null, side: 'original', busy: false };
const store = {
  get(k, fb) { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
let opened = new Set();
const now = () => Date.now() + state.offset;
const herKey = (() => {
  const k = new URLSearchParams(location.search).get('k');
  if (k) store.set('advent-her-key', k);
  return k || store.get('advent-her-key', '');
})();
const apiHeaders = herKey ? { 'x-her-key': herKey } : {};
const openedKey = () => `${state.data.preview ? 'advent-preview' : 'advent'}-opened-${state.data.year}`;

async function refresh() {
  if (state.refreshing) return;
  state.refreshing = true;
  try {
    const res = await fetch('/api/calendar' + location.search, { cache: 'no-store', headers: apiHeaders });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    state.data = data;
    state.offset = data.serverNow - Date.now();
    state.byDoor = Object.fromEntries(data.doors.map((d) => [d.door, d]));
    opened = new Set(store.get(openedKey(), []));
    for (const d of data.doors) if (d.opened) opened.add(d.door);
    applySettings(data.settings);
    render();
    tick();
  } catch {
    toast('The North Pole isn’t answering. Try refreshing.');
  } finally {
    state.refreshing = false;
  }
}

async function postChoice(payload) {
  const res = await fetch('/api/choice' + location.search, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...apiHeaders },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (data.door) {
    state.byDoor[data.door.door] = data.door;
    for (const d of Object.values(state.byDoor)) if (d.unlocked && d.door !== data.door.door) d.poolAvailable = data.door.poolAvailable;
  }
  if (!res.ok) throw new Error(data.error || res.status);
  return data.door;
}

function applySettings(s) {
  $('#yr').textContent = s.year;
  $('#title').textContent = s.title;
  $('#sub').textContent = s.subtitle;
  $('#foot').textContent = s.footer;
  $('#seal-letter').textContent = s.monogram;
  document.title = s.title;
}

// The plan currently showing for a door: her final pick, else the original.
const finalPlan = (d) => (d.pick === 'alternate' && d.offered ? d.offered : d.original);

// ── Board ────────────────────────────────────────────────

function buildDoor(door, idx, month) {
  const el = document.createElement('button');
  el.className = `door tone-${TONES[idx % 3]}`;
  el.dataset.door = door;
  el.style.setProperty('--i', `${idx * 0.05}s`);
  el.style.setProperty('--sweep', `${(door * 0.37) % 4}s`);
  const opens = state.data.unlockDays[door - 1];
  el.innerHTML =
    `<div class="cavity"><div class="photo-bg"></div><div class="glow"></div><div class="inside"></div></div>` +
    `<div class="leaf left"><div class="face front"><span class="tag">Tonight</span>` +
    `<div class="ornament">${svgIcon(ICON_SEQ[(door - 1) % ICON_SEQ.length])}</div>` +
    `<div class="num">${month.slice(0, 3)}</div><div class="mon">Opens Dec ${opens}</div>` +
    `<span class="lock">${LOCK}</span><span class="knob"></span></div><div class="face back"></div></div>`;
  return el;
}

function render() {
  const board = $('#board');
  if (!board.children.length) {
    ORDER.forEach((door, i) => board.appendChild(buildDoor(door, i, state.byDoor[door].month)));
  }
  const { today, year, unlockDays } = state.data;
  for (const el of board.children) {
    const door = +el.dataset.door;
    const info = state.byDoor[door];
    const isOpen = info.unlocked && opened.has(door);
    if (isOpen && !el.classList.contains('open')) {
      el.classList.add('no-anim', 'open');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('no-anim')));
    }
    el.classList.toggle('unlocked', info.unlocked);
    el.classList.toggle('locked', !info.unlocked);
    el.classList.toggle('ready', info.unlocked && !isOpen);
    el.classList.toggle('today', today.year === year && today.month === 12 && today.day === unlockDays[door - 1] && info.unlocked);
    el.setAttribute('aria-label', info.unlocked
      ? `${info.month}${isOpen ? ': ' + finalPlan(info).title : ', ready to open'}`
      : `${info.month}, opens December ${unlockDays[door - 1]}`);
    renderInside(el, info);
  }
}

function renderInside(el, info) {
  const inside = el.querySelector('.inside');
  const bg = el.querySelector('.photo-bg');
  if (!info.unlocked) { inside.replaceChildren(); bg.style.backgroundImage = ''; return; }
  const plan = finalPlan(info);
  bg.style.backgroundImage = plan.image ? `url("${plan.image}")` : '';
  const status = info.pick ? 'Locked in' : info.offered ? 'Deciding…' : '';
  inside.replaceChildren(span('in-day', info.month), span('in-title', plan.title));
  if (status) inside.append(span('in-pick', status));
}

function span(cls, text) {
  const s = document.createElement('span');
  s.className = cls;
  s.textContent = text;
  return s;
}

$('#board').addEventListener('click', (e) => {
  const el = e.target.closest('.door');
  if (!el || !state.data) return;
  const door = +el.dataset.door;
  const info = state.byDoor[door];
  if (!info.unlocked) {
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
    toast(lockedMessage(info));
    return;
  }
  if (!el.classList.contains('open')) {
    el.classList.add('open');
    el.classList.remove('ready');
    opened.add(door);
    store.set(openedKey(), [...opened]);
    if (state.data.canChoose) postChoice({ door, action: 'open' }).catch(() => {});
    const r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 120);
    setTimeout(() => openCard(door), 850);
  } else {
    openCard(door);
  }
});

function lockedMessage(info) {
  const ms = info.unlockAt - now();
  const hrs = ms / 3.6e6;
  let wait;
  if (hrs < 1) wait = `${Math.max(1, Math.ceil(ms / 60000))} minutes to go`;
  else if (hrs < 24) wait = `${Math.ceil(hrs)} hours to go`;
  else { const d = Math.ceil(hrs / 24); wait = `${d} ${d === 1 ? 'night' : 'nights'} to go`; }
  return `Not yet, sneaky. ${info.month} opens December ${state.data.unlockDays[info.door - 1]} at midnight — ${wait}.`;
}

// ── Clock & countdown ────────────────────────────────────

const narrow = matchMedia('(max-width: 480px)').matches;
const clockFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: narrow ? 'short' : 'long', month: narrow ? 'short' : 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const pad = (n) => String(n).padStart(2, '0');

function tick() {
  const d = state.data;
  if (!d) return;
  $('#clock').textContent = `${clockFmt.format(new Date(now()))} PT`;
  const cd = $('#countdown');
  const preview = d.preview ? `<span class="cd-preview">Preview mode${d.simulated ? ' · simulated date' : ''}</span>` : '';
  if (!d.nextUnlock) {
    cd.innerHTML = `${preview}<span class="cd-done">Every door is open. Here’s to our year.</span>`;
    return;
  }
  const ms = d.nextUnlock.at - now();
  if (ms <= 0) {
    if (!d.simulated) refresh();
    return;
  }
  const s = Math.floor(ms / 1000);
  const units = [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'mins'], [s % 60, 'secs']];
  const shown = units[0][0] > 0 ? units : units.slice(1);
  const label = d.unlockedCount === 0 ? 'The first door opens in' : `${state.byDoor[d.nextUnlock.door].month} opens in`;
  cd.innerHTML = `${preview}<span class="cd-label">${label}</span><div class="cd-units">${shown
    .map(([v, l]) => `<div class="cd-unit"><b>${pad(v)}</b><i>${l}</i></div>`).join('')}</div>`;
}
setInterval(tick, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.data && !state.data.simulated) refresh(); });

// ── Card ─────────────────────────────────────────────────

const modal = $('#modal');
const wrap = $('.card-wrap');
let armTimer;

function openCard(door) {
  const info = state.byDoor[door];
  state.card = door;
  state.side = info.pick === 'alternate' ? 'alternate' : 'original';
  fillCard();
  modal.hidden = false;
  $('.card').scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('show')));
  setTimeout(() => $('.close').focus({ preventScroll: true }), 300);
}

function closeCard() {
  modal.classList.remove('show');
  setTimeout(() => { modal.hidden = true; }, 500);
}

function fillCard() {
  const info = state.byDoor[state.card];
  const side = state.side;
  const v = side === 'alternate' ? info.offered : info.original;
  const { dateYear, signoff } = state.data.settings;

  $('#card-eyebrow').textContent = `${info.month} ${dateYear}  ·  Date No. ${ROMAN[info.door]}`;

  const tag = $('#option-tag');
  tag.hidden = !info.offered || Boolean(info.pick);
  tag.textContent = side === 'original' ? `The ${info.month} plan` : 'The alternate';
  tag.classList.toggle('alt', side === 'alternate');

  $('#card-title').textContent = v.title;

  const fig = $('#card-figure');
  fig.hidden = !v.image;
  if (v.image) $('#card-img').src = v.image;

  $('#card-body').replaceChildren(...String(v.body || '').split(/\n\s*\n/).filter(Boolean).map((t) => {
    const p = document.createElement('p');
    p.textContent = t.trim();
    return p;
  }));

  const decided = Boolean(info.pick);
  const viewOnly = !state.data.canChoose;
  $('#choose').hidden = decided || viewOnly || info.fixed;
  $('#choose-hint').hidden = decided && !viewOnly && !info.fixed;
  $('#choose-hint').textContent = info.fixed
    ? 'Tickets in hand. No swapping this one.'
    : viewOnly
    ? (decided ? 'Her choice is locked in.' : 'View only. The choosing is hers.')
    : 'Once you choose, it’s final.';
  if (!decided) {
    const flip = $('#btn-flip');
    if (!info.offered) {
      flip.textContent = 'Not feeling it? See an alternate';
      flip.hidden = !info.poolAvailable;
    } else {
      flip.textContent = side === 'original' ? 'See the alternate' : `Back to the ${info.month} plan`;
      flip.hidden = false;
    }
    disarm();
  }
  $('#stamp').hidden = !decided;
  $('#card-sign').textContent = signoff ? `— ${signoff}` : '';
}

function flipTo(side) {
  wrap.classList.add('flip-out');
  setTimeout(() => {
    state.side = side;
    fillCard();
    $('.card').scrollTop = 0;
    wrap.classList.remove('flip-out');
    wrap.classList.add('flip-in');
    void wrap.offsetWidth;
    wrap.classList.remove('flip-in');
  }, 320);
}

$('#btn-flip').addEventListener('click', async () => {
  const info = state.byDoor[state.card];
  if (info.offered) { flipTo(state.side === 'original' ? 'alternate' : 'original'); return; }
  if (state.busy) return;
  state.busy = true;
  try {
    await postChoice({ door: info.door, action: 'reveal' });
    flipTo('alternate');
    renderInside(document.querySelector(`.door[data-door="${info.door}"]`), state.byDoor[info.door]);
  } catch {
    toast('Couldn’t find an alternate right now. Try again in a moment.');
    fillCard();
  } finally {
    state.busy = false;
  }
});

function disarm() {
  clearTimeout(armTimer);
  const b = $('#btn-pick');
  b.classList.remove('armed');
  b.textContent = 'Choose this one';
}

$('#btn-pick').addEventListener('click', async (e) => {
  const btn = e.currentTarget;
  if (!btn.classList.contains('armed')) {
    btn.classList.add('armed');
    btn.textContent = 'Tap again to lock it in';
    clearTimeout(armTimer);
    armTimer = setTimeout(disarm, 4000);
    return;
  }
  if (state.busy) return;
  state.busy = true;
  clearTimeout(armTimer);
  const info = state.byDoor[state.card];
  try {
    const d = await postChoice({ door: info.door, action: 'pick', pick: state.side });
    const r = btn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 140);
    fillCard();
    renderInside(document.querySelector(`.door[data-door="${d.door}"]`), d);
    toast(`<b>Locked in for ${escapeHTML(d.month)}</b><br>${escapeHTML(finalPlan(d).title)}`);
  } catch {
    toast('That didn’t save. Check your connection and try again.');
    fillCard();
  } finally {
    state.busy = false;
  }
});

modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeCard(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeCard(); });

// ── Toast ────────────────────────────────────────────────

let toastTimer;
function toast(html) {
  const t = $('#toast');
  t.innerHTML = html;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ── Snow ─────────────────────────────────────────────────

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

(function snow() {
  const c = $('#snow');
  const ctx = c.getContext('2d');
  let w, h, flakes = [];
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function size() {
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(reduced ? 40 : 200, Math.round((w * h) / 8000));
    flakes = Array.from({ length: n }, () => make(Math.random() * h));
  }
  function make(y = -10) {
    const z = Math.random();
    return { x: Math.random() * w, y, z, r: 0.6 + z * 2.4, vy: 0.25 + z * 0.9, ph: Math.random() * 6.28, sw: 0.3 + Math.random() * 0.8 };
  }
  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy * (reduced ? 0.3 : 1);
      f.x += Math.sin(t / 1600 + f.ph) * f.sw * 0.35;
      if (f.y > h + 10) Object.assign(f, make());
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,250,240,${0.25 + f.z * 0.6})`;
      ctx.shadowColor = 'rgba(255,255,255,.8)';
      ctx.shadowBlur = f.z > 0.75 ? 6 : 0;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', size);
  size();
  requestAnimationFrame(frame);
})();

// ── Gold burst ───────────────────────────────────────────

const burstCanvas = $('#burst');
const bctx = burstCanvas.getContext('2d');
let flecks = [];
let bursting = false;
const GOLDS = ['#fff1c4', '#f0d488', '#d8b25a', '#c9973a', '#a8761e', '#ffffff', '#e0505b'];

function burst(x, y, count) {
  if (reduced) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  burstCanvas.width = innerWidth * dpr;
  burstCanvas.height = innerHeight * dpr;
  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 2 + Math.random() * 7;
    flecks.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3.5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      w: 3 + Math.random() * 5, h: 1.5 + Math.random() * 3, life: 1, decay: 0.008 + Math.random() * 0.012,
      c: GOLDS[(Math.random() * GOLDS.length) | 0], star: Math.random() < 0.18,
    });
  }
  if (!bursting) { bursting = true; requestAnimationFrame(burstFrame); }
}

function burstFrame() {
  bctx.clearRect(0, 0, innerWidth, innerHeight);
  flecks = flecks.filter((p) => p.life > 0);
  for (const p of flecks) {
    p.vy += 0.16; p.vx *= 0.985; p.vy *= 0.985;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.decay;
    bctx.save();
    bctx.globalAlpha = Math.max(p.life, 0);
    bctx.translate(p.x, p.y);
    bctx.rotate(p.rot);
    bctx.fillStyle = p.c;
    if (p.star) {
      bctx.shadowColor = '#fff1c4'; bctx.shadowBlur = 10;
      bctx.beginPath();
      for (let i = 0; i < 8; i++) { const r = i % 2 ? 1.2 : 4; const a = (i * Math.PI) / 4; bctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      bctx.fill();
    } else {
      bctx.scale(1, Math.cos(p.rot * 3));
      bctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }
    bctx.restore();
  }
  if (flecks.length) requestAnimationFrame(burstFrame);
  else { bursting = false; bctx.clearRect(0, 0, innerWidth, innerHeight); }
}

// ── Garland ──────────────────────────────────────────────

const BULBS = ['#ffcf7a', '#ff5d5d', '#7fe0a8', '#ffb35c', '#8fb6ff', '#ffe9a8'];
function drawGarland() {
  const svg = $('#garland');
  const w = document.documentElement.clientWidth;
  const h = 120;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const swags = Math.max(2, Math.round(w / 400));
  const sw = w / swags;
  let d = 'M-10 4';
  for (let i = 0; i < swags; i++) d += ` Q${sw * i + sw / 2} ${h * 0.82} ${sw * (i + 1) + (i === swags - 1 ? 10 : 0)} 4`;
  const ns = 'http://www.w3.org/2000/svg';
  svg.innerHTML = `<path class="wire" d="${d}"/><path class="wire b" d="${d}" transform="translate(0 1.5)"/>`;
  const path = svg.querySelector('.wire');
  const len = path.getTotalLength();
  const step = w < 600 ? 38 : 46;
  let k = 0;
  for (let l = step / 2; l < len; l += step, k++) {
    const p = path.getPointAtLength(l);
    const p2 = path.getPointAtLength(Math.min(len, l + 1));
    const ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
    const tilt = Math.max(-25, Math.min(25, ang * 0.6)) + (k % 2 ? 8 : -8);
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${tilt.toFixed(1)})`);
    const c = BULBS[k % BULBS.length];
    g.innerHTML = `<rect class="socket" x="-3" y="0" width="6" height="6" rx="1"/>` +
      `<path class="bulb" style="--c:${c};--d:${(2.4 + ((k * 37) % 23) / 10).toFixed(1)}s;--delay:-${((k * 53) % 40) / 10}s" d="M0 5.5c-4.2 0-5.6 4.2-5.6 7.6 0 4.4 3 8.4 5.6 9.4 2.6-1 5.6-5 5.6-9.4 0-3.4-1.4-7.6-5.6-7.6z"/>` +
      `<ellipse class="shine" cx="-2" cy="11" rx="1.2" ry="2.6"/>`;
    svg.appendChild(g);
  }
}
let gTimer;
addEventListener('resize', () => { clearTimeout(gTimer); gTimer = setTimeout(drawGarland, 150); });

// ── Boot ─────────────────────────────────────────────────

document.querySelectorAll('[data-divider]').forEach((el) => { el.innerHTML = DIVIDER; });
document.querySelectorAll('[data-corner]').forEach((el) => { el.innerHTML = CORNER; });
$('#seal-svg').innerHTML = sealSVG();
drawGarland();
refresh();
