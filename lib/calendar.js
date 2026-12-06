import { settings, months, alternates, unlockDays } from './days.js';
import { TZ, partsInTZ, midnightInTZ } from './time.js';

export const DOORS = months.length;

// Her private link is /?k=HER_KEY. Anyone else gets a view-only calendar
// that can't open, reveal or pick on her behalf. Unset HER_KEY = no restriction.
export function isHer(request) {
  const key = process.env.HER_KEY;
  if (!key) return true;
  const given = request.headers.get('x-her-key') || new URL(request.url).searchParams.get('k');
  return given === key;
}

export function isPreview(url) {
  const key = process.env.PREVIEW_KEY;
  return Boolean(key) && url.searchParams.get('preview') === key;
}

// Resolves "now". In preview mode, ?asOf=2026-12-10 or 2026-12-10T21:30 (Pacific)
// simulates a moment; ?preview=KEY alone unlocks everything.
export function resolveNow(url) {
  const preview = isPreview(url);
  const asOf = url.searchParams.get('asOf');
  if (preview && asOf) {
    const [date, time = '00:00'] = asOf.split('T');
    const [y, m, d] = date.split('-').map(Number);
    const [h, mi] = time.split(':').map(Number);
    if (y && m && d) {
      return { now: midnightInTZ(y, m, d) + ((h || 0) * 60 + (mi || 0)) * 60000, preview, simulated: true, all: false };
    }
  }
  return { now: Date.now(), preview, simulated: false, all: preview };
}

export const unlockAt = (door) => midnightInTZ(settings.year, 12, unlockDays[door - 1]);
export const isUnlocked = (door, now, all) => all || now >= unlockAt(door);

// ── Alternate pool ─────────────────────────────────────────
// state: { [door]: { offered?: itemId, pick?: 'original' | 'alternate', at?: ms } }
// itemId: an alternates key, or `month:N` for a month's original that was swapped out.

export function itemContent(id) {
  if (id?.startsWith('month:')) {
    const { month, ...rest } = months[Number(id.slice(6)) - 1];
    return { id, ...rest };
  }
  return alternates[id] ? { id, ...alternates[id] } : null;
}

export function pool(state) {
  const entries = Object.entries(state);
  const set = new Set(Object.keys(alternates));
  for (const [door, s] of entries) if (s.pick === 'alternate') set.add(`month:${door}`);
  for (const [, s] of entries) if (s.offered && (s.pick === 'alternate' || !s.pick)) set.delete(s.offered);
  return [...set];
}

export function doorView(door, now, all, state) {
  const { month } = months[door - 1];
  if (!isUnlocked(door, now, all)) return { door, month, unlocked: false, unlockAt: unlockAt(door) };
  const s = state[door] || {};
  const { month: _, ...original } = months[door - 1];
  return {
    door,
    month,
    unlocked: true,
    unlockDay: unlockDays[door - 1],
    original,
    offered: s.offered ? itemContent(s.offered) : null,
    pick: s.pick || null,
    opened: Boolean(s.opened || s.pick || s.offered),
    fixed: Boolean(original.fixed),
    poolAvailable: !original.fixed && pool(state).length > 0,
  };
}

export function buildCalendar(url, state) {
  const { now, preview, simulated, all } = resolveNow(url);
  const doors = [];
  for (let d = 1; d <= DOORS; d++) doors.push(doorView(d, now, all, state));
  const locked = doors.filter((d) => !d.unlocked).sort((a, b) => a.unlockAt - b.unlockAt);
  const today = partsInTZ(now);
  return {
    serverNow: now,
    tz: TZ,
    year: settings.year,
    settings,
    unlockDays,
    today: { year: today.year, month: today.month, day: today.day },
    unlockedCount: DOORS - locked.length,
    nextUnlock: locked[0] ? { door: locked[0].door, day: unlockDays[locked[0].door - 1], at: locked[0].unlockAt } : null,
    preview,
    simulated,
    doors,
  };
}

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers },
  });
}
