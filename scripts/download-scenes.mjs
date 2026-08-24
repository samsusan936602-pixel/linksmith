/**
 * download-scenes.mjs — Download royalty-free golf photos from Unsplash to public/scenes/
 */
import { mkdir } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), 'public', 'scenes');

// Curated Unsplash photo IDs (royalty-free, high quality golf photos)
const PHOTOS = [
  { id: 'hero-golf', url: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&q=80&auto=format&fit=crop' },
  { id: 'cat-essentials', url: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80&auto=format&fit=crop' },
  { id: 'cat-organization', url: 'https://images.unsplash.com/photo-1592919505780-303950717480?w=800&q=80&auto=format&fit=crop' },
  { id: 'cat-gifts', url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80&auto=format&fit=crop' },
  { id: 'cat-training', url: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&q=80&auto=format&fit=crop' },
  { id: 'story-band', url: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&q=80&auto=format&fit=crop' },
  { id: 'about-hero', url: 'https://images.unsplash.com/photo-1592919505780-303950717480?w=1600&q=80&auto=format&fit=crop' },
  { id: 'about-craft', url: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&q=80&auto=format&fit=crop' },
];

async function download(url, filepath) {
  try {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await pipeline(Readable.fromWeb(res.body), createWriteStream(filepath));
    return true;
  } catch(e) {
    console.warn(`  Failed: ${e.message}`);
    return false;
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });
  let ok = 0;
  for (const p of PHOTOS) {
    const fp = path.join(OUT, `${p.id}.jpg`);
    console.log(`Downloading ${p.id}...`);
    if (await download(p.url, fp)) {
      ok++;
      console.log(`  OK`);
    }
  }
  console.log(`\nDownloaded ${ok}/${PHOTOS.length} images to public/scenes/`);
}

main().catch(e => { console.error(e); process.exit(1); });
