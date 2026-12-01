export function pickNextIndex(length: number, previous: number | null, random = Math.random): number {
  if (length < 1) return -1;
  if (length === 1 || previous === null || previous < 0 || previous >= length) {
    return Math.floor(random() * length);
  }
  const candidate = Math.floor(random() * (length - 1));
  return candidate >= previous ? candidate + 1 : candidate;
}
