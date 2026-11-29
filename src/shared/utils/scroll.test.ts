import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScrollProgress,
  clampProgress,
  isHeaderCompact,
  resolveScrollDirection,
} from './scroll';

test('clampProgress clamps out-of-range and non-finite values', () => {
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(1.5), 1);
  assert.equal(clampProgress(Number.NaN), 0);
  assert.equal(clampProgress(0.42), 0.42);
});

test('calculateScrollProgress computes normalized 0..1 ratio safely', () => {
  assert.equal(calculateScrollProgress(0, 2000, 1000), 0);
  assert.equal(calculateScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(calculateScrollProgress(1000, 2000, 1000), 1);
  assert.equal(calculateScrollProgress(100, 900, 1000), 0);
});

test('resolveScrollDirection detects down, up, jitter immunity, and top idle', () => {
  assert.equal(resolveScrollDirection(0, 8, 'down'), 'idle');
  assert.equal(resolveScrollDirection(100, 140, 'idle'), 'down');
  assert.equal(resolveScrollDirection(140, 138, 'down'), 'down');
  assert.equal(resolveScrollDirection(140, 100, 'down'), 'up');
});

test('isHeaderCompact compacts only after scrolling past hero threshold downward', () => {
  assert.equal(isHeaderCompact(20, 'down'), false);
  assert.equal(isHeaderCompact(180, 'down'), true);
  assert.equal(isHeaderCompact(180, 'up'), false);
});
