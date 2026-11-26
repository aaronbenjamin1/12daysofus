import { timingSafeEqual, createHash } from 'node:crypto';
import { settings, months, alternates, unlockDays } from '../lib/days.js';
import { itemContent, json } from '../lib/calendar.js';
import { loadState } from '../lib/store.js';

const digest = (s) => createHash('sha256').update(String(s)).digest();

function passwordOk(given) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real || typeof given !== 'string') return false;
  return timingSafeEqual(digest(given), digest(real));
}

// POST { password } → every month's plan, the alternate pool, and her picks so far.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Bad request' }, 400);
  }
  if (!passwordOk(body.password)) {
    await new Promise((r) => setTimeout(r, 600));
    return json({ error: 'Wrong password' }, 401);
  }

  const state = await loadState(request, false);
  return json({
    settings,
    months: months.map((m, i) => {
      const s = state[i + 1] || {};
      return {
        door: i + 1,
        opens: `December ${unlockDays[i]}`,
        ...m,
        status: s.pick === 'alternate' ? 'swapped' : s.pick === 'original' ? 'kept' : s.offered ? 'deciding' : null,
        swappedFor: s.pick === 'alternate' ? itemContent(s.offered)?.title : null,
      };
    }),
    alternates: Object.values(alternates),
  });
}
