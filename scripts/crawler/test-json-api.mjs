import { chromium } from 'playwright';

const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function test() {
  const stores = [
    'https://www.golftrainingaids.com/products.json?limit=5',
    'https://www.tourstriker.com/products.json?limit=5',
    'https://www.golfswag.com/products.json?limit=5',
    'https://www.redropegolf.com/products.json?limit=5',
    'https://www.golfapparelco.com/products.json?limit=5',
    'https://www.superstrokeusa.com/products.json?limit=5',
    'https://www.eyelinegolf.com/products.json?limit=5',
    'https://store.pgatoursuperstore.com/products.json?limit=5',
    'https://www.wilson.com/products.json?limit=5',
    'https://www.callawaygolf.com/products.json?limit=5',
  ];

  for (const url of stores) {
    console.log(`\n=== ${url} ===`);
    try {
      const res = await fetch(url, { headers: { 'User-Agent': ua } });
      console.log('Status:', res.status);
      if (res.ok) {
        const data = await res.json();
        const products = data.products || [];
        console.log('Products:', products.length);
        if (products.length > 0) {
          const p = products[0];
          console.log('Sample:', JSON.stringify({
            title: p.title,
            price: p.variants?.[0]?.price,
            image: p.images?.[0]?.src?.substring(0, 80),
            product_type: p.product_type,
          }));
        }
      }
    } catch(e) {
      console.log('Error:', e.message);
    }
  }
}

test().catch(e => { console.error(e); process.exit(1); });
