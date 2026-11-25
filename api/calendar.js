import { buildCalendar, isPreview, json } from '../lib/calendar.js';
import { loadState } from '../lib/store.js';

export async function GET(request) {
  const url = new URL(request.url);
  const state = await loadState(request, isPreview(url));
  return json(buildCalendar(url, state));
}
