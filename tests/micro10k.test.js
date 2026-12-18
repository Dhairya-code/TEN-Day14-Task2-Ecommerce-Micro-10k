import test from 'node:test';
import assert from 'node:assert/strict';
import { generate10kCatalogue, validateToast } from '../src/micro10kLogic.js';

test('generates 10,000 records quickly and validates toast', () => {
  const start = performance.now();
  const items = generate10kCatalogue(10000);
  const elapsed = performance.now() - start;
  assert.equal(items.length, 10000);
  assert.ok(elapsed < 500);
  assert.equal(validateToast('Added SKU-10000').valid, true);
});

test('edge case: handles empty, very large, and wrong-type input', () => {
  assert.equal(generate10kCatalogue(0).length, 0);
  assert.equal(validateToast('').valid, false);
  assert.equal(validateToast('x'.repeat(300)).valid, false);
  assert.equal(validateToast(null).valid, false);
});
