/**
 * scrape.mjs — Shopify products.json API scraper.
 * Writes raw/<category>.json after EACH store so progress is never lost.
 */
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(process.cwd(), 'scripts/crawler');
const RAW = path.join(ROOT, 'raw');
const IMG = path.join(ROOT, 'raw', 'images');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const arg = (flag) => { const i = process.argv.indexOf(flag); return i > -1 ? process.argv[i + 1] : null; };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const STORES = [
  'https://www.tourstriker.com',
  'https://www.golfswag.com',
  'https://www.superstrokeusa.com',
  'https://www.eyelinegolf.com',
  'https://www.golftrainingaids.com',
];

const KEYWORDS = {
  essentials: ['towel', 'marker', 'tee', 'brush', 'groove', 'ball marker', 'divot', 'glove', 'headcover', 'cleaner', 'hat clip', 'scorecard', 'pitchfix', 'poker chip', 'bottle'],
  organization: ['organizer', 'storage', 'bag', 'pouch', 'case', 'box', 'cover', 'rack', 'holder', 'trunk', 'locker', 'caddy', 'stand bag', 'duffel', 'cooler', 'lunch'],
  gifts: ['gift', 'bundle', 'package', 'kit', 'collection', 'card', 'set'],
  training: ['training', 'putting', 'swing', 'alignment', 'mirror', 'gate', 'mat', 'trainer', 'aid', 'practice', 'tempo', 'impact', 'chipping', 'net', 'stick', 'board', 'path', 'radar', 'launch', 'strap', 'band', 'connector'],
};

function categorize(title, type) {
  const text = ((title || '') + ' ' + (type || '')).toLowerCase();
  let best = null, score = 0;
  for (const [cat, kws] of Object.entries(KEYWORDS)) {
    let s = 0;
    for (const kw of kws) if (text.includes(kw)) s++;
    if (s > score) { score = s; best = cat; }
  }
  return best;
}

async function downloadImage(url) {
  try {
    if (!url || url.length < 10) return null;
    if (url.startsWith('//')) url = 'https:' + url;
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) return null;
    const hash = crypto.createHash('md5').update(url).digest('hex').slice(0, 12);
    const ext = (url.match(/\.(jpe?g|png|webp|avif)/i)?.[1] || 'jpg').toLowerCase();
    const file = `${hash}.${ext}`;
    await mkdir(IMG, { recursive: true });
    await pipeline(Readable.fromWeb(res.body), createWriteStream(path.join(IMG, file)));
    return { file, hash, url };
  } catch { return null; }
}

async function fetchProducts(storeUrl) {
  const all = [];
  for (let page = 1; page <= 3; page++) {
    const url = `${storeUrl}/products.json?limit=250&page=${page}`;
    console.log(`  Fetching ${url}`);
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) { console.log(`  Status ${res.status}`); break; }
      const data = await res.json();
      const prods = data.products || [];
      if (prods.length === 0) break;
      all.push(...prods);
      console.log(`  Got ${prods.length} (total: ${all.length})`);
      if (prods.length < 250) break;
      await sleep(800);
    } catch(e) { console.log(`  Error: ${e.message}`); break; }
  }
  return all;
}

async function saveFiles(byCat) {
  for (const [cat, prods] of Object.entries(byCat)) {
    await writeFile(path.join(RAW, `${cat}.json`), JSON.stringify(prods, null, 2));
  }
}

async function main() {
  const only = arg('--only');
  await mkdir(RAW, { recursive: true });
  const byCat = { essentials: [], organization: [], gifts: [], training: [] };
  const max = 25;

  for (const storeUrl of STORES) {
    const label = storeUrl.replace('https://www.', '');
    console.log(`\n=== ${label} ===`);
    const products = await fetchProducts(storeUrl);
    console.log(`  Total: ${products.length}`);

    for (const sp of products) {
      const title = sp.title || '';
      const pType = sp.product_type || '';
      const cat = categorize(title, pType);
      if (!cat) continue;
      if (only && cat !== only) continue;
      if (byCat[cat].length >= max) continue;

      const variant = sp.variants?.[0];
      const price = variant?.price ? Number(variant.price) : null;
      if (!price || price <= 0) continue;

      const images = (sp.images || []).map((i) => i.src).filter(Boolean);
      if (images.length === 0) continue;

      // Download only 1 image to save time
      const localImages = [];
      const dl = await downloadImage(images[0]);
      if (dl) localImages.push(dl);
      else continue;
      await sleep(150);

      const compareAt = variant?.compare_at_price ? Number(variant.compare_at_price) : null;
      const specs = (sp.options || []).map((o) => ({ label: o.name, value: (o.values || []).join(', ') }));
      const desc = (sp.body_html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim().substring(0, 300);

      byCat[cat].push({
        title, category: cat, price,
        compareAt: compareAt && compareAt > price ? compareAt : undefined,
        images: [images[0]],
        localImages,
        description: desc || `${title} — premium golf gear by LINKSMITH.`,
        specs: specs.length > 0 ? specs : [{ label: 'Type', value: pType || 'Golf Accessory' }],
        variants: (sp.options || []).map((o) => ({ name: o.name, options: (o.values || []).slice(0, 6).map((v) => ({ label: v, value: v.toLowerCase(), available: true })) })),
        rating: 4.5 + Math.random() * 0.4,
        reviews: Math.floor(Math.random() * 200) + 20,
        sku: sp.id?.toString() || '',
        sourceUrl: `${storeUrl}/products/${sp.handle}`,
      });
      console.log(`  [${cat}] ${byCat[cat].length}/${max}: ${title.substring(0, 50)}`);
    }

    // Save after each store
    await saveFiles(byCat);
    const counts = Object.entries(byCat).map(([c, a]) => `${c}:${a.length}`).join(' ');
    console.log(`  Saved. ${counts}`);

    const allFull = Object.values(byCat).every((a) => a.length >= max);
    if (allFull) { console.log('All full!'); break; }
  }

  const total = Object.values(byCat).reduce((s, a) => s + a.length, 0);
  console.log(`\nTotal: ${total} products.`);
  console.log('Next: npm run crawl:clean');
}

main().catch((e) => { console.error(e); process.exit(1); });
