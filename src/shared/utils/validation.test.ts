import test from 'node:test';
import assert from 'node:assert/strict';
import { hasContactErrors, validateContactForm } from './validation';

test('validateContactForm flags missing or invalid fields', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'Hi',
  });

  assert.equal(hasContactErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('validateContactForm passes for valid contact submissions', () => {
  const errors = validateContactForm({
    name: 'Sara Ahmadi',
    email: 'sara@prism4.dev',
    message: 'We would love to collaborate on a new design system.',
  });

  assert.equal(hasContactErrors(errors), false);
  assert.deepEqual(errors, {});
});
