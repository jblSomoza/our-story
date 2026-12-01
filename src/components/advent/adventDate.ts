const YEAR = 2026;
const guatemalaDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Guatemala',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

export function unlockedDay(now: Date): number {
  const parts = guatemalaDate.formatToParts(now);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const year = value('year');
  const month = value('month');
  const day = value('day');

  if (year < YEAR || (year === YEAR && month < 12)) return 0;
  if (year > YEAR) return 24;
  return month === 12 ? Math.min(day, 24) : 24;
}
