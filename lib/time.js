export const TZ = 'America/Los_Angeles';

const fmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

// Wall-clock parts in Pacific time for an epoch ms.
export function partsInTZ(ms) {
  const p = {};
  for (const { type, value } of fmt.formatToParts(new Date(ms))) p[type] = value;
  return {
    year: +p.year,
    month: +p.month,
    day: +p.day,
    hour: +p.hour % 24,
    minute: +p.minute,
    second: +p.second,
  };
}

function offsetAt(ms) {
  const p = partsInTZ(ms);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}

// Epoch ms of 12:00 AM Pacific on the given date (handles PST/PDT).
export function midnightInTZ(y, m, d) {
  const guess = Date.UTC(y, m - 1, d);
  const first = guess - offsetAt(guess);
  return guess - offsetAt(first);
}
