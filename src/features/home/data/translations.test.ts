import test from 'node:test';
import assert from 'node:assert/strict';
import { translations } from './translations';

test('English and Persian translation dictionaries have complete key parity', () => {
  const enKeys = Object.keys(translations.en).sort();
  const faKeys = Object.keys(translations.fa).sort();
  assert.deepEqual(enKeys, faKeys);

  assert.equal(typeof translations.en.hero.badge, 'string');
  assert.equal(typeof translations.fa.hero.badge, 'string');
  assert.ok(translations.fa.hero.headlinePersianFull);
  assert.equal(
    Object.keys(translations.en.sections).length,
    Object.keys(translations.fa.sections).length,
  );
  assert.equal(
    Object.keys(translations.en.nav).length,
    Object.keys(translations.fa.nav).length,
  );
});
