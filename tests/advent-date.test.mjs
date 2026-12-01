import assert from 'node:assert/strict';
import test from 'node:test';
import { unlockedDay } from '../src/components/advent/adventDate.ts';

test('el calendario espera al 1 de diciembre en Guatemala', () => {
  assert.equal(unlockedDay(new Date('2026-12-01T05:59:59Z')), 0);
  assert.equal(unlockedDay(new Date('2026-12-01T06:00:00Z')), 1);
});

test('el día 5 permite abrir también los días pendientes', () => {
  assert.equal(unlockedDay(new Date('2026-12-05T18:00:00Z')), 5);
});

test('los días posteriores al 24 permanecen disponibles', () => {
  assert.equal(unlockedDay(new Date('2026-12-31T18:00:00Z')), 24);
  assert.equal(unlockedDay(new Date('2027-01-01T06:00:00Z')), 24);
});
