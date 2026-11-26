import { buildCalendar, isPreview, isHer, json } from '../lib/calendar.js';
import { loadState } from '../lib/store.js';

export async function GET(request) {
  const url = new URL(request.url);
  const state = await loadState(request, isPreview(url));
  const data = buildCalendar(url, state);
  data.canChoose = data.preview || isHer(request);
  return json(data);
}
