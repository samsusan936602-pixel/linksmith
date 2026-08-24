import { chromium } from 'playwright';

const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function testUrl(ctx, label, url) {
  console.log(`\n=== ${label}: ${url} ===`);
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(4000);
    const title = await page.title();
    console.log('Title:', title);

    // Get product links
    const links = await page.$$eval('a[href*="/products/"]', els =>
      [...new Set(els.map(e => e.href))].slice(0, 5)
    );
    console.log('Product links count:', links.length, links.slice(0, 3));

    // Get JSON-LD
    const jsonld = await page.$$eval('script[type="application/ld+json"]', els =>
      els.map(e => { try { return JSON.parse(e.textContent); } catch { return null; } }).filter(Boolean)
    );
    console.log('JSON-LD blocks:', jsonld.length);

    // Check price selectors
    const sels = await page.evaluate(() => {
      const test = ['.price-item', '.money', '[class*="price"]', '.product-price', '[data-price]', '.price'];
      return test.map(s => s + ': ' + document.querySelectorAll(s).length);
    });
    console.log('Price selectors:', JSON.stringify(sels));

    // Get sample product data
    if (links.length > 0) {
      const sample = await page.evaluate(() => {
        const card = document.querySelector('[class*="product"], .card, li.grid__item, .product-card');
        if (!card) return 'no card found';
        const html = card.innerHTML.substring(0, 500);
        return html;
      });
      console.log('Sample card HTML:', sample.substring(0, 300));
    }
  } catch(e) {
    console.log('Error:', e.message);
  }
  await page.close();
}

async function test() {
  const browser = await chromium.launch({ headless: true, args: ['--disable-blink-features=AutomationControlled','--no-sandbox'] });
  const ctx = await browser.newContext({
    userAgent: ua, viewport: { width: 1920, height: 1080 }, locale: 'en-US',
    extraHTTPHeaders: { 'Accept-Language': 'en-US,en;q=0.9' }
  });
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  const urls = [
    ['training-1', 'https://www.golftrainingaids.com/collections/all'],
    ['training-2', 'https://www.eyelinegolf.com/collections/all'],
    ['training-3', 'https://www.tourstriker.com/collections/all'],
    ['essentials-1', 'https://www.golfballs.com/collections/golf-accessories'],
    ['essentials-2', 'https://store.golfdigest.com/collections/all'],
    ['essentials-3', 'https://www.bestgolfstuff.com/collections/all'],
    ['gifts-1', 'https://www.golfballs.com/collections/golf-gifts'],
    ['gifts-2', 'https://www.golfbox.com/collections/gifts'],
    ['org-1', 'https://www.golfballs.com/collections/golf-bags'],
    ['org-2', 'https://www.2ndswing.com/collections/used-golf-bags'],
  ];

  for (const [label, url] of urls) {
    await testUrl(ctx, label, url);
  }

  await browser.close();
  console.log('\nDone.');
}

test().catch(e => { console.error(e); process.exit(1); });
