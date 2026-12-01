import { pickNextIndex } from './pickNext.ts';

export const DAILY_LIMIT = 2;

export type LanternProgress = {
  day: string;
  used: number;
  lastIndex: number | null;
};

const guatemalaDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Guatemala',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

export function guatemalaDayKey(now: Date): string {
  const parts = guatemalaDate.formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month').padStart(2, '0')}-${part('day').padStart(2, '0')}`;
}

export function readProgress(raw: string | null, now: Date, count: number): LanternProgress {
  const day = guatemalaDayKey(now);
  const fresh = { day, used: 0, lastIndex: null };
  if (!raw) return fresh;

  try {
    const saved = JSON.parse(raw);
    if (
      saved.day !== day ||
      !Number.isInteger(saved.used) || saved.used < 0 || saved.used > DAILY_LIMIT ||
      (saved.used > 0 && (!Number.isInteger(saved.lastIndex) || saved.lastIndex < 0 || saved.lastIndex >= count))
    ) return fresh;
    return { day, used: saved.used, lastIndex: saved.used === 0 ? null : saved.lastIndex };
  } catch {
    return fresh;
  }
}

export function nextProgress(
  current: LanternProgress,
  count: number,
  now: Date,
  random = Math.random,
): LanternProgress | null {
  const today = guatemalaDayKey(now);
  const base = current.day === today ? current : { day: today, used: 0, lastIndex: null };
  if (count < 1 || base.used >= DAILY_LIMIT) return null;
  return {
    day: today,
    used: base.used + 1,
    lastIndex: pickNextIndex(count, base.lastIndex, random),
  };
}
