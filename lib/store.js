// Where her choices live.
//  • With Upstash Redis (Vercel → Storage → Upstash): saved on the server, same on every device,
//    and you can see them at /api/choice?preview=KEY.
//  • Without it: saved in a cookie on her device.
// Preview mode always uses separate storage so testing never touches her real picks.

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const storeEnabled = Boolean(URL_ && TOKEN);

const redisKey = (preview) => (preview ? 'advent:state:preview' : 'advent:state');
const cookieName = (preview) => (preview ? 'advent_state_preview' : 'advent_state');

async function redis(command) {
  const res = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  return (await res.json()).result;
}

function readCookie(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

export async function loadState(request, preview) {
  try {
    const raw = storeEnabled ? await redis(['GET', redisKey(preview)]) : readCookie(request, cookieName(preview));
    const state = raw ? JSON.parse(raw) : {};
    return state && typeof state === 'object' ? state : {};
  } catch {
    return {};
  }
}

// Returns headers to attach to the response (a cookie when there's no Redis).
export async function saveState(request, state, preview) {
  const value = JSON.stringify(state);
  if (storeEnabled) {
    await redis(['SET', redisKey(preview), value]);
    return {};
  }
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return {
    'set-cookie': `${cookieName(preview)}=${encodeURIComponent(value)}; Path=/; Max-Age=63072000; SameSite=Lax; HttpOnly${secure}`,
  };
}
