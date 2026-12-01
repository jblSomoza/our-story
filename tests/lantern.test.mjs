import assert from 'node:assert/strict';
import test from 'node:test';
import { pickNextIndex } from '../src/components/lantern/pickNext.ts';
import { guatemalaDayKey, nextProgress, readProgress } from '../src/components/lantern/lanternUsage.ts';

test('el farolillo no repite el recuerdo anterior', () => {
  for (let previous = 0; previous < 12; previous++) {
    assert.notEqual(pickNextIndex(12, previous, () => 0), previous);
    assert.notEqual(pickNextIndex(12, previous, () => 0.99), previous);
  }
});

test('funciona con listas vacías o de un solo recuerdo', () => {
  assert.equal(pickNextIndex(0, null), -1);
  assert.equal(pickNextIndex(1, 0), 0);
});

test('permite dos revelaciones al día y conserva el límite al recargar', () => {
  const now = new Date('2026-12-05T18:00:00Z');
  const first = nextProgress(readProgress(null, now, 12), 12, now, () => 0);
  assert.equal(first?.used, 1);
  const second = nextProgress(first, 12, now, () => 0);
  assert.equal(second?.used, 2);
  assert.notEqual(second?.lastIndex, first?.lastIndex);
  assert.equal(nextProgress(second, 12, now), null);
  assert.deepEqual(readProgress(JSON.stringify(second), now, 12), second);
});

test('reinicia los intentos a medianoche en Guatemala', () => {
  const before = new Date('2026-12-06T05:59:59Z');
  const after = new Date('2026-12-06T06:00:00Z');
  assert.equal(guatemalaDayKey(before), '2026-12-05');
  assert.equal(guatemalaDayKey(after), '2026-12-06');
  const used = { day: guatemalaDayKey(before), used: 2, lastIndex: 3 };
  assert.equal(readProgress(JSON.stringify(used), after, 12).used, 0);
  assert.equal(nextProgress(used, 12, after, () => 0)?.used, 1);
});
