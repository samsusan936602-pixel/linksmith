import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(resolve(root, 'src/lib/data/crawled.ts'), 'utf8');
const declaration = source.indexOf('export const crawledProducts');
const assignment = source.indexOf('=', declaration);
const start = source.indexOf('[', assignment);
const end = source.lastIndexOf('];');
if (declaration < 0 || assignment < declaration || start < assignment || end < start) throw new Error('Could not locate crawled product data.');

const products = JSON.parse(source.slice(start, end + 1));
const catalog = Object.fromEntries(products.map((product) => [product.id, {
  id: product.id,
  sku: product.sku,
  title: product.title,
  unitAmount: Math.round(Number(product.price) * 100),
  currency: 'usd',
}]));

const destination = resolve(root, 'server/catalog.json');
await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Exported ${Object.keys(catalog).length} payment catalog products.`);
