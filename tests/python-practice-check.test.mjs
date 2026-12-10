import test from 'node:test';
import assert from 'node:assert/strict';
import { bookOutputMatches } from '../src/utils/python-practice-check.mjs';

test('book output check accepts different titles and page counts on the same line', () => {
  assert.equal(bookOutputMatches(['Python', 20], 'Python contains 20 pages\n'), true);
  assert.equal(bookOutputMatches(['Rivers', 0], 'Rivers: 0 pages\n'), true);
  assert.equal(bookOutputMatches(['1984', 1984], '1984 has 1984 pages\n'), true);
});

test('book output check does not celebrate unrelated, incomplete or split output', () => {
  for (const [values, output] of [
    [['Python', 20], 'Hello world\n'],
    [['Python', 20], 'Python contains 200 pages\n'],
    [['Python', 20], 'Python contains -20 pages\n'],
    [['Python', 20], 'Python contains 20.5 pages\n'],
    [['20', 20], '20\n'],
    [['Python', 20], 'Python\n20\n'],
    [['Python'], 'Python contains 20 pages\n'],
    [['Python', 20], ''],
    [null, 'Python contains 20 pages\n'],
  ]) assert.equal(bookOutputMatches(values, output), false);
});
