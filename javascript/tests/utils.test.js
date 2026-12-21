import test from 'node:test';
import assert from 'node:assert/strict';
import { debounce } from '../utils/debounce.js';
import { groupBy } from '../utils/groupBy.js';
import { formatCurrency } from '../utils/formatCurrency.js';

test('debounce runs once with the last arguments', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const calls = [];
  const run = debounce(value => calls.push(value), 100);
  run('a');
  run('b');
  t.mock.timers.tick(100);
  assert.deepEqual(calls, ['b']);
});

test('groupBy groups items by key', () => {
  assert.deepEqual(groupBy([1, 2, 3], n => (n % 2 ? 'odd' : 'even')), { odd: [1, 3], even: [2] });
});

test('formatCurrency formats rupees with Indian grouping', () => {
  assert.equal(formatCurrency(100000), '₹1,00,000.00');
});
