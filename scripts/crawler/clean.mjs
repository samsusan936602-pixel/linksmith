/**
 * clean.mjs — Stage 2: dedupe images, clamp prices, validate.
 * Reads raw/<cat>.json, writes output/<cat>.json.
 */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'scripts/crawler');
const RAW = path.join(ROOT, 'raw');
const OUT = path.join(ROOT, 'output');

const BAD_HINTS = ['watermark', 'logo', 'placeholder', 'sprite', 'icon', 'swatch'];
const UNAVAILABLE_TITLE = /\bsold\s*out\b/i;

const clampPrice = (price, [min, max]) => {
  if (!price || Number.isNaN(price)) return null;
  return Math.min(Math.max(Math.round(price), min), max);
};

function dedupeImages(localImages = []) {
  const seen = new Set();
  const kept = [];
  for (const img of localImages) {
    const lower = (img.file || img.url || '').toLowerCase();
    if (BAD_HINTS.some((h) => lower.includes(h))) continue;
    if (seen.has(img.hash)) continue;
    seen.add(img.hash);
    kept.push(img);
  }
  return kept;
}

async function main() {
  const cfg = JSON.parse(await readFile(path.join(ROOT, 'targets.json'), 'utf8'));
  const bands = cfg.priceBands || { essentials: [39,69], organization:[49,150], gifts:[49,200], training:[39,150] };
  await mkdir(OUT, { recursive: true });

  let files = [];
  try { files = (await readdir(RAW)).filter((f) => f.endsWith('.json')); }
  catch { console.error('No raw/ dir. Run scrape first.'); process.exit(1); }

  let totalKept = 0, totalDropped = 0;

  for (const file of files) {
    const category = file.replace('.json', '');
    const band = bands[category] || [25, 200];
    const records = JSON.parse(await readFile(path.join(RAW, file), 'utf8'));
    const cleaned = [];
    const seenTitles = new Set();

    for (const r of records) {
      const images = dedupeImages(r.localImages || []).map((i) => `/products/${i.file}`);
      const price = clampPrice(r.price, band);
      const title = (r.title || '').trim();
      const titleKey = title.toLowerCase();

      if (
        !title ||
        !price ||
        images.length === 0 ||
        UNAVAILABLE_TITLE.test(title) ||
        seenTitles.has(titleKey)
      ) {
        totalDropped++;
        continue;
      }

      seenTitles.add(titleKey);

      cleaned.push({
        title, category, price,
        compareAt: r.compareAt || undefined,
        images,
        description: r.description || `${title} — premium golf gear by LINKSMITH.`,
        specs: r.specs || [],
        variants: r.variants || [{ name: 'Color', options: [{ label:'Navy', value:'navy', available:true }, { label:'Camel', value:'camel', available:true }] }],
        rating: r.rating || 4.6,
        reviews: r.reviews || 0,
        sku: r.sku || '',
        sourceUrl: r.sourceUrl || '',
      });
    }

    await writeFile(path.join(OUT, file), JSON.stringify(cleaned, null, 2));
    totalKept += cleaned.length;
    console.log(`${category}: kept ${cleaned.length}, dropped ${records.length - cleaned.length}`);
  }

  console.log(`\nTotal: ${totalKept} kept, ${totalDropped} dropped.`);
  console.log('Next: npm run crawl:import');
}

main().catch((e) => { console.error(e); process.exit(1); });
