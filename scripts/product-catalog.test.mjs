import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const retainedTitle = 'Speed Trap 1.0 Rod Tether Kit';
const removedTitle = 'SOLD OUT - Shag Bag';

function generatedTitles() {
  const source = readFileSync('src/lib/data/crawled.ts', 'utf8');
  return [...source.matchAll(/"title":\s*"([^"]+)"/g)].map((match) => match[1]);
}

function cleanedTitles() {
  const files = ['essentials', 'organization', 'gifts', 'training'];
  return files.flatMap((category) =>
    JSON.parse(readFileSync(`scripts/crawler/output/${category}.json`, 'utf8')).map(
      (product) => product.title
    )
  );
}

for (const [label, titles] of [
  ['cleaned crawler output', cleanedTitles()],
  ['generated storefront data', generatedTitles()],
]) {
  test(`${label} keeps one Speed Trap product`, () => {
    assert.equal(titles.filter((title) => title === retainedTitle).length, 1);
  });

  test(`${label} excludes the sold-out Shag Bag`, () => {
    assert.equal(titles.includes(removedTitle), false);
  });
}
