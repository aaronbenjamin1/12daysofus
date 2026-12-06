import { months } from '../lib/days.js';
import { DOORS, isHer, isPreview, resolveNow, isUnlocked, doorView, pool, itemContent, json } from '../lib/calendar.js';
import { loadState, saveState, storeEnabled } from '../lib/store.js';

// GET /api/choice?preview=KEY → what she's chosen so far (needs Redis to see her device's picks).
export async function GET(request) {
  const url = new URL(request.url);
  if (!isPreview(url)) return json({ error: 'Not found' }, 404);
  const state = await loadState(request, false);
  const doors = months.map((m, i) => {
    const s = state[i + 1] || {};
    const final = s.pick === 'alternate' ? itemContent(s.offered)?.title : m.title;
    return {
      month: m.month,
      status: s.pick ? `locked in (${s.pick})` : s.offered ? 'alternate revealed, undecided' : 'untouched',
      date: final,
      alternateShown: s.offered ? itemContent(s.offered)?.title : null,
    };
  });
  return json({ storeEnabled, pool: pool(state).map((id) => itemContent(id).title), doors });
}

// POST { door, action: 'reveal' }               → draw a random alternate from the pool (sticky)
// POST { door, action: 'pick', pick: 'original' | 'alternate' } → final, can't be changed
// POST { door, action: 'open' }                → remember the door was opened (any device)
// POST { action: 'reset' }  (preview only)      → clear preview state
export async function POST(request) {
  const url = new URL(request.url);
  const preview = isPreview(url);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Bad request' }, 400);
  }

  if (!preview && !isHer(request)) return json({ error: 'View only' }, 403);
  const state = await loadState(request, preview);

  if (body.action === 'reset') {
    if (!preview) return json({ error: 'Not found' }, 404);
    return json({ ok: true }, 200, await saveState(request, {}, true));
  }

  const door = Number(body.door);
  if (!Number.isInteger(door) || door < 1 || door > DOORS) return json({ error: 'Bad request' }, 400);
  const { now, all } = resolveNow(url);
  if (!isUnlocked(door, now, all)) return json({ error: 'Not yet' }, 403);

  const s = (state[door] ||= {});
  const view = () => doorView(door, now, all, state);
  if (body.action === 'open') {
    if (s.opened) return json({ ok: true, door: view() });
    s.opened = true;
    try {
      return json({ ok: true, door: view() }, 200, await saveState(request, state, preview));
    } catch {
      return json({ error: 'Could not save' }, 502);
    }
  }
  if (s.pick) return json({ error: 'Already chosen', door: view() }, 409);

  if (body.action === 'reveal') {
    if (months[door - 1].fixed) return json({ error: 'This one is set', door: view() }, 409);
    if (!s.offered) {
      const options = pool(state);
      if (!options.length) return json({ error: 'No alternates left', door: view() }, 409);
      s.offered = options[Math.floor(Math.random() * options.length)];
    }
  } else if (body.action === 'pick') {
    if (!['original', 'alternate'].includes(body.pick)) return json({ error: 'Bad request' }, 400);
    if (body.pick === 'alternate' && !s.offered) return json({ error: 'Nothing to pick' }, 400);
    s.pick = body.pick;
    s.at = Date.now();
  } else {
    return json({ error: 'Bad request' }, 400);
  }

  try {
    const headers = await saveState(request, state, preview);
    return json({ ok: true, door: view() }, 200, headers);
  } catch {
    return json({ error: 'Could not save' }, 502);
  }
}
