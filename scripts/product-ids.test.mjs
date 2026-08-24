import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

function productIdsFromGeneratedData() {
  const source = readFileSync('src/lib/data/crawled.ts', 'utf8');
  return [...source.matchAll(/"id":\s*"([^"]+)"/g)].map((match) => match[1]);
}

test('all generated product IDs are unique', () => {
  const ids = productIdsFromGeneratedData();
  const counts = new Map();

  for (const id of ids) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  const duplicates = [...counts.entries()].filter(([, count]) => count > 1);

  assert.equal(ids.length, 90);
  assert.deepEqual(duplicates, []);
});
