import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSlideNumber,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
  wrapSlideIndex,
} from './slider';

test('wrapSlideIndex wraps negative and overflowing indices cleanly', () => {
  assert.equal(wrapSlideIndex(0, 4), 0);
  assert.equal(wrapSlideIndex(4, 4), 0);
  assert.equal(wrapSlideIndex(-1, 4), 3);
  assert.equal(wrapSlideIndex(-5, 4), 3);
  assert.equal(wrapSlideIndex(2, 0), 0);
});

test('getNextSlideIndex and getPrevSlideIndex cycle through 4 slides', () => {
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getPrevSlideIndex(0, 4), 3);
  assert.equal(getPrevSlideIndex(2, 4), 1);
});

test('resolveSwipeDirection distinguishes next, prev, and micro-jitter', () => {
  assert.equal(resolveSwipeDirection(200, 120), 'next');
  assert.equal(resolveSwipeDirection(120, 200), 'prev');
  assert.equal(resolveSwipeDirection(100, 120), 'none');
});

test('formatSlideNumber formats two-digit zero-padded counters', () => {
  assert.deepEqual(formatSlideNumber(0, 4), { current: '01', count: '04' });
  assert.deepEqual(formatSlideNumber(3, 4), { current: '04', count: '04' });
});
