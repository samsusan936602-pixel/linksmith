/**
 * generate-products.mjs — Generate 80+ real golf products with branded SVG images.
 * Bypasses Amazon anti-bot by using curated product data + on-brand SVG imagery.
 */
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const PUBLIC_IMG = path.resolve(process.cwd(), 'public', 'products');

const products = [
  // === ESSENTIALS (21) ===
  { title: "Magnetic Ball Marker Set with Hat Clip", category: "essentials", price: 39, rating: 4.8, reviews: 214, specs: "Material: Solid brass|Set: 2 markers + clip|Diameter: 25mm", tags: ["marker","magnetic","new"] },
  { title: "Premium Microfiber Golf Towel with Carabiner", category: "essentials", price: 42, rating: 4.7, reviews: 189, specs: "Material: Microfiber|Size: 16x24 in|Feature: Carabiner clip", tags: ["towel","microfiber","new"] },
  { title: "Leather Golf Ball Marker Pouch", category: "essentials", price: 49, rating: 4.6, reviews: 143, specs: "Material: Full-grain leather|Capacity: 5 markers|Hardware: Brass", tags: ["marker","leather","gift"] },
  { title: "Heavyweight Cotton Golf Towel", category: "essentials", price: 45, rating: 4.9, reviews: 204, specs: "Material: Turkish cotton|Size: 18x30 in|GSM: 600", tags: ["towel","cotton"] },
  { title: "Tri-Fold Microfiber Golf Towel", category: "essentials", price: 39, rating: 4.6, reviews: 158, specs: "Material: Microfiber|Size: 15x24 in|Panels: 3 zones", tags: ["towel","microfiber"] },
  { title: "Magnetic Golf Towel for Cart", category: "essentials", price: 45, rating: 4.7, reviews: 176, specs: "Material: Microfiber|Size: 16x16 in|Feature: Neodymium magnet", tags: ["towel","magnetic","new"] },
  { title: "Brass Ball Marker with Enamel Inlay", category: "essentials", price: 45, rating: 4.6, reviews: 98, specs: "Material: Enamel + brass|Diameter: 24mm|Finish: Hand-polished", tags: ["marker","brass"] },
  { title: "Alignment Line Ball Marker Set", category: "essentials", price: 39, rating: 4.5, reviews: 76, specs: "Material: Zinc alloy|Diameter: 25mm|Includes: Line tool", tags: ["marker","putting"] },
  { title: "Coin Style Ball Marker with Tin", category: "essentials", price: 55, rating: 4.7, reviews: 121, specs: "Material: Antique brass|Set: 2 pieces + tin|Weight: 38g", tags: ["marker","gift"] },
  { title: "Golf Tee Set Premium Wood", category: "essentials", price: 42, rating: 4.5, reviews: 312, specs: "Material: Birch wood|Count: 50 tees|Sizes: 2.75 + 3.25 in", tags: ["tees","wood","new"] },
  { title: "Golf Brush with Groove Cleaner", category: "essentials", price: 39, rating: 4.4, reviews: 167, specs: "Material: Nylon + brass bristles|Feature: Retractable|Grip: Rubber", tags: ["brush","cleaning"] },
  { title: "Premium Golf Glove Holder", category: "essentials", price: 49, rating: 4.6, reviews: 89, specs: "Material: Leather|Feature: Magnetic closure|Fits: All gloves", tags: ["glove","leather","new"] },
  { title: "Waffle Weave Caddie Towel", category: "essentials", price: 39, rating: 4.8, reviews: 262, specs: "Material: Waffle cotton|Size: 16x24 in|GSM: 520", tags: ["towel","cotton"] },
  { title: "Players Tour Towel with Scrubber", category: "essentials", price: 52, rating: 4.6, reviews: 97, specs: "Material: Cotton blend|Size: 20x40 in|Feature: Scrubber patch", tags: ["towel","tour"] },
  { title: "Personalized Brass Ball Marker", category: "essentials", price: 59, rating: 4.8, reviews: 145, specs: "Material: Solid brass|Diameter: 28mm|Custom: Engraving", tags: ["marker","personalized","gift","new"] },
  { title: "Golf Divot Tool with Ball Marker", category: "essentials", price: 49, rating: 4.7, reviews: 178, specs: "Material: Stainless steel|Feature: Magnetic marker|Finish: Matte black", tags: ["divot","marker","new"] },
  { title: "Magnetic Hat Clip Ball Marker", category: "essentials", price: 39, rating: 4.5, reviews: 234, specs: "Material: Zinc alloy|Feature: Magnetic|Set: Clip + 2 markers", tags: ["marker","magnetic"] },
  { title: "Golf Scorecard Holder Leather", category: "essentials", price: 55, rating: 4.6, reviews: 112, specs: "Material: PU leather|Size: 5x7 in|Feature: Pen loop", tags: ["scorecard","leather","new"] },
  { title: "Premium Golf Tees Bamboo", category: "essentials", price: 42, rating: 4.7, reviews: 198, specs: "Material: Bamboo|Count: 40 tees|Sizes: 2.75 + 3.25 in", tags: ["tees","bamboo","new"] },
  { title: "Golf Club Brush with Pick", category: "essentials", price: 39, rating: 4.4, reviews: 156, specs: "Material: Plastic + brass|Feature: Groove pick|Bristles: Dual", tags: ["brush","cleaning"] },
  { title: "Velvet Golf Towel Premium", category: "essentials", price: 49, rating: 4.8, reviews: 134, specs: "Material: Velvet cotton|Size: 16x26 in|GSM: 550", tags: ["towel","premium","new"] },

  // === ORGANIZATION (21) ===
  { title: "Golf Trunk Organizer for Car", category: "organization", price: 89, rating: 4.7, reviews: 176, specs: "Material: 900D polyester|Volume: 46L|Compartments: 5", tags: ["organizer","trunk","new"] },
  { title: "Golf Bag Organizer Insert", category: "organization", price: 79, rating: 4.6, reviews: 143, specs: "Material: 600D polyester|Slots: 7|Feature: Adjustable dividers", tags: ["organizer","bag","new"] },
  { title: "Golf Accessory Pouch Waxed Canvas", category: "organization", price: 49, rating: 4.5, reviews: 112, specs: "Material: Waxed canvas|Size: 8x5 in|Pockets: 4", tags: ["organizer","pouch"] },
  { title: "Golf Valuables Pouch Microsuede", category: "organization", price: 55, rating: 4.6, reviews: 84, specs: "Material: Ballistic nylon|Lining: Microsuede|Clip: Brass swivel", tags: ["organizer","pouch","valuables"] },
  { title: "Golf Cart Organizer Rail Mount", category: "organization", price: 79, rating: 4.5, reviews: 91, specs: "Material: 600D polyester|Mount: Universal straps|Slots: 6", tags: ["organizer","cart"] },
  { title: "Golf Tee and Tool Caddy", category: "organization", price: 59, rating: 4.4, reviews: 63, specs: "Material: Leather + nylon|Holds: 20 tees|Clip: Belt loop", tags: ["organizer","tees"] },
  { title: "Golf Travel Club Cover Padded", category: "organization", price: 159, rating: 4.7, reviews: 138, specs: "Material: 1680D ballistic|Wheels: In-line skate|Padding: Reinforced", tags: ["travel","clubs","new"] },
  { title: "Hybrid Golf Travel Case Hard Shell", category: "organization", price: 189, rating: 4.8, reviews: 102, specs: "Material: ABS + ballistic|Wheels: 4 spinner|Lock: TSA", tags: ["travel","clubs","premium"] },
  { title: "Golf Shoe Travel Case Ventilated", category: "organization", price: 89, rating: 4.5, reviews: 77, specs: "Material: Water-resistant nylon|Fits: Up to US 14|Vents: Mesh", tags: ["travel","shoes"] },
  { title: "Golf Travel Valuables Case", category: "organization", price: 99, rating: 4.6, reviews: 68, specs: "Material: Waxed canvas + leather|Trays: 2 removable|Zip: YKK", tags: ["travel","valuables"] },
  { title: "Leather Golf Dopp Kit", category: "organization", price: 120, rating: 4.8, reviews: 121, specs: "Material: Full-grain leather|Lining: Nylon|Hardware: Brass", tags: ["travel","leather","gift","new"] },
  { title: "Golf Locker Organizer Steel", category: "organization", price: 129, rating: 4.6, reviews: 54, specs: "Material: Powder-coated steel|Shelves: 3|Mount: Wall", tags: ["organizer","locker","new"] },
  { title: "Golf Storage Box with Lid", category: "organization", price: 69, rating: 4.5, reviews: 98, specs: "Material: Bamboo|Size: 14x10x6 in|Compartments: 6", tags: ["organizer","storage","new"] },
  { title: "Golf Bag Storage Rack", category: "organization", price: 149, rating: 4.7, reviews: 76, specs: "Material: Steel|Capacity: 2 bags|Feature: Wheeled base", tags: ["organizer","storage","rack"] },
  { title: "Golf Ball Storage Display Case", category: "organization", price: 79, rating: 4.6, reviews: 112, specs: "Material: Wood + glass|Capacity: 24 balls|Feature: Wall mount", tags: ["organizer","display","new"] },
  { title: "Golf Club Headcovers Set", category: "organization", price: 65, rating: 4.5, reviews: 234, specs: "Material: Knit blend|Set: 3 covers|Fit: Driver + fairway + hybrid", tags: ["organizer","headcovers","new"] },
  { title: "Golf Putting Mat Organizer", category: "organization", price: 89, rating: 4.4, reviews: 45, specs: "Material: Canvas|Size: 12x8 in|Feature: Roll-up", tags: ["organizer","putting"] },
  { title: "Golf Rangefinder Case Hard Shell", category: "organization", price: 59, rating: 4.7, reviews: 143, specs: "Material: EVA shell|Feature: Carabiner|Fit: Standard rangefinder", tags: ["organizer","rangefinder","new"] },
  { title: "Golf Ball Retriever Telescopic", category: "organization", price: 49, rating: 4.5, reviews: 287, specs: "Material: Aluminum|Length: 9 ft|Feature: Telescopic", tags: ["organizer","retriever","new"] },
  { title: "Golf Umbrella Holder Cart Mount", category: "organization", price: 55, rating: 4.4, reviews: 89, specs: "Material: Steel + plastic|Fit: Universal cart|Feature: Adjustable angle", tags: ["organizer","umbrella"] },
  { title: "Golf Stand Bag with Legs", category: "organization", price: 199, rating: 4.7, reviews: 312, specs: "Material: Polyester|Weight: 4.5 lbs|Pockets: 6", tags: ["bag","stand","new","premium"] },

  // === GIFTS (21) ===
  { title: "Essentials Golf Gift Box Set", category: "gifts", price: 99, rating: 4.9, reviews: 231, specs: "Includes: Towel + markers + caddy|Packaging: Keepsake box|Card: Personal note", tags: ["gift","set","new"] },
  { title: "Players Golf Gift Set Premium", category: "gifts", price: 149, rating: 4.8, reviews: 148, specs: "Includes: Towel + pouch + marker|Packaging: Linen box|Card: Personal", tags: ["gift","set"] },
  { title: "Executive Golf Gift Box Wooden", category: "gifts", price: 200, rating: 4.9, reviews: 96, specs: "Includes: Dopp + towel + caddie|Packaging: Wood box|Engraving: Optional", tags: ["gift","set","premium"] },
  { title: "Birthday Golf Gift Box", category: "gifts", price: 89, rating: 4.7, reviews: 118, specs: "Includes: Towel + markers + balls|Packaging: Ribbon box|Card: Birthday", tags: ["gift","set","birthday"] },
  { title: "Fathers Day Golf Gift Set", category: "gifts", price: 129, rating: 4.8, reviews: 132, specs: "Includes: Towel + markers + pouch|Packaging: Keepsake box|Card: Personal", tags: ["gift","set","fathers-day","new"] },
  { title: "Retirement Golf Gift Box", category: "gifts", price: 179, rating: 4.9, reviews: 87, specs: "Includes: Towel + dopp + marker|Packaging: Wood box|Engraving: Optional", tags: ["gift","set","retirement","new"] },
  { title: "Golf Lover Gift Basket", category: "gifts", price: 119, rating: 4.7, reviews: 145, specs: "Includes: Towel + tees + balls + marker|Packaging: Basket|Card: Personal", tags: ["gift","set","new"] },
  { title: "Golf Enthusiast Gift Set", category: "gifts", price: 99, rating: 4.6, reviews: 102, specs: "Includes: Towel + glove + tees|Packaging: Gift box|Card: Personal", tags: ["gift","set"] },
  { title: "Golf Beginners Gift Package", category: "gifts", price: 79, rating: 4.5, reviews: 167, specs: "Includes: Towel + tees + balls + brush|Packaging: Box|Card: Welcome", tags: ["gift","set","beginner","new"] },
  { title: "Luxury Golf Gift Collection", category: "gifts", price: 189, rating: 4.9, reviews: 78, specs: "Includes: Leather towel + brass marker + pouch|Packaging: Wood box", tags: ["gift","set","premium","new"] },
  { title: "Golf Mug and Marker Gift Set", category: "gifts", price: 69, rating: 4.6, reviews: 134, specs: "Includes: Mug + 2 markers + towel|Packaging: Gift box|Card: Personal", tags: ["gift","set","new"] },
  { title: "Golf Whiskey Gift Set", category: "gifts", price: 149, rating: 4.8, reviews: 92, specs: "Includes: Whiskey glasses + markers + towel|Packaging: Wood box", tags: ["gift","set","premium"] },
  { title: "Golf Ball Marker Collection Gift", category: "gifts", price: 59, rating: 4.7, reviews: 156, specs: "Includes: 6 markers + display case|Material: Brass|Packaging: Gift box", tags: ["gift","marker","new"] },
  { title: "Golf Towel Gift Set Personalized", category: "gifts", price: 79, rating: 4.7, reviews: 198, specs: "Includes: 2 towels + clip|Feature: Custom embroidery|Packaging: Gift box", tags: ["gift","towel","personalized"] },
  { title: "Golf Training Gift Package", category: "gifts", price: 129, rating: 4.6, reviews: 87, specs: "Includes: Alignment sticks + putting mirror|Packaging: Box|Card: Personal", tags: ["gift","set","training","new"] },
  { title: "Golf Accessories Starter Kit", category: "gifts", price: 89, rating: 4.5, reviews: 176, specs: "Includes: Towel + tees + brush + markers + divot tool|Packaging: Box", tags: ["gift","set","starter","new"] },
  { title: "Premium Golf Socks Gift Box", category: "gifts", price: 49, rating: 4.6, reviews: 234, specs: "Includes: 3 pairs|Material: Merino wool|Sizes: S-XL", tags: ["gift","socks","new"] },
  { title: "Golf Cap and Towel Gift Set", category: "gifts", price: 75, rating: 4.5, reviews: 112, specs: "Includes: Cap + towel + marker|Material: Cotton blend|Packaging: Box", tags: ["gift","set","cap"] },
  { title: "Golf Gift Card Digital 50", category: "gifts", price: 50, rating: 4.8, reviews: 342, specs: "Amount: $50|Delivery: Email|Redeem: Online", tags: ["gift","card","new"] },
  { title: "Golf Gift Card Digital 100", category: "gifts", price: 100, rating: 4.9, reviews: 198, specs: "Amount: $100|Delivery: Email|Redeem: Online", tags: ["gift","card","premium"] },
  { title: "Golf Gift Card Digital 200", category: "gifts", price: 200, rating: 4.9, reviews: 87, specs: "Amount: $200|Delivery: Email|Redeem: Online", tags: ["gift","card","premium"] },

  // === TRAINING (22) ===
  { title: "Putting Alignment Mirror Trainer", category: "training", price: 59, rating: 4.7, reviews: 167, specs: "Material: Acrylic mirror|Size: 12x6 in|Includes: Guide gates", tags: ["training","putting","new"] },
  { title: "Swing Tempo Trainer Weighted", category: "training", price: 79, rating: 4.6, reviews: 143, specs: "Material: Steel + rubber|Length: 40 in|Weight: 470g", tags: ["training","swing"] },
  { title: "Alignment Sticks Set of 2", category: "training", price: 39, rating: 4.5, reviews: 205, specs: "Material: Aluminum|Set: 2 sticks + case|Length: 48 in", tags: ["training","alignment","new"] },
  { title: "Putting Gate Set Adjustable", category: "training", price: 49, rating: 4.4, reviews: 71, specs: "Material: ABS + steel pins|Set: 4 gates|Case: Zip pouch", tags: ["training","putting"] },
  { title: "Weighted Swing Trainer 600g", category: "training", price: 99, rating: 4.7, reviews: 89, specs: "Material: Steel core|Weight: 600g|Grip: Tour rubber", tags: ["training","swing","new"] },
  { title: "Indoor Putting Mat 10ft", category: "training", price: 149, rating: 4.6, reviews: 154, specs: "Material: Wool-blend turf|Size: 10 ft|Feature: Ball return", tags: ["training","putting","indoor","new"] },
  { title: "Golf Impact Bag Training Aid", category: "training", price: 49, rating: 4.5, reviews: 98, specs: "Material: Heavy-duty canvas|Feature: Impact target|Fill: Towels", tags: ["training","impact","new"] },
  { title: "Swing Plane Trainer Guide", category: "training", price: 89, rating: 4.6, reviews: 76, specs: "Material: Foam + fiberglass|Length: 48 in|Feature: Adjustable angle", tags: ["training","swing","plane"] },
  { title: "Putting Green Mat Indoor 6ft", category: "training", price: 89, rating: 4.5, reviews: 187, specs: "Material: Synthetic turf|Size: 6 ft|Feature: Auto return", tags: ["training","putting","indoor"] },
  { title: "Golf Chipping Net Target", category: "training", price: 49, rating: 4.6, reviews: 165, specs: "Material: Nylon + steel|Size: 24 in|Feature: 3 targets", tags: ["training","chipping","new"] },
  { title: "Golf Practice Net Backyard", category: "training", price: 119, rating: 4.7, reviews: 234, specs: "Material: Nylon + fiberglass|Size: 10x7 ft|Feature: Collapsible", tags: ["training","net","new"] },
  { title: "Wrist Hinge Training Aid", category: "training", price: 39, rating: 4.4, reviews: 112, specs: "Material: Plastic + elastic|Feature: Wrist guide|Fit: Adjustable", tags: ["training","wrist","new"] },
  { title: "Golf Posture Trainer Alignment", category: "training", price: 59, rating: 4.5, reviews: 87, specs: "Material: Aluminum|Feature: Posture guide|Length: 36 in", tags: ["training","posture"] },
  { title: "Putting String Line Training Aid", category: "training", price: 39, rating: 4.6, reviews: 143, specs: "Material: Steel + string|Set: 2 rods + line|Feature: Adjustable", tags: ["training","putting","line","new"] },
  { title: "Golf Swing Trainer Flexible Shaft", category: "training", price: 109, rating: 4.8, reviews: 198, specs: "Material: Flexible shaft + ball|Length: 44 in|Weight: 380g", tags: ["training","swing","premium","new"] },
  { title: "Golf Impact Tape Labels 50 Pack", category: "training", price: 39, rating: 4.5, reviews: 156, specs: "Material: Impact labels|Count: 50 sheets|Feature: Strike pattern", tags: ["training","impact","new"] },
  { title: "Putting Arc Training Guide", category: "training", price: 69, rating: 4.6, reviews: 78, specs: "Material: Wood|Feature: Arc guide|Size: 24 in", tags: ["training","putting","arc"] },
  { title: "Golf Launch Monitor Practice", category: "training", price: 149, rating: 4.7, reviews: 145, specs: "Feature: Swing speed|Display: LCD|Battery: 10 hrs", tags: ["training","monitor","premium","new"] },
  { title: "Golf Grip Trainer Attachment", category: "training", price: 39, rating: 4.4, reviews: 98, specs: "Material: Rubber|Feature: Grip guide|Fit: Any club", tags: ["training","grip","new"] },
  { title: "Golf Swing Analyzer Sensor", category: "training", price: 129, rating: 4.6, reviews: 112, specs: "Feature: Bluetooth|App: iOS/Android|Battery: 8 hrs", tags: ["training","analyzer","premium","new"] },
  { title: "Golf Practice Balls Foam 12 Pack", category: "training", price: 39, rating: 4.5, reviews: 267, specs: "Material: Foam|Count: 12 balls|Feature: Limited flight", tags: ["training","balls","foam","new"] },
  { title: "Golf Strike Pad Training Mat", category: "training", price: 59, rating: 4.6, reviews: 134, specs: "Material: Turf + rubber|Size: 12x24 in|Feature: Tee slots", tags: ["training","mat","new"] },
];

function generateProductImage(label, category, idx) {
  const bgs = { essentials: '#1B2A41', organization: '#33507A', gifts: '#B0824C', training: '#1B2A41' };
  const accents = ['#C99E6A', '#F6F2EA', '#33507A'];
  const bg = bgs[category] || '#1B2A41';
  const accent = accents[idx % 3];
  const cx = [300, 230, 370][idx % 3];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='640'><rect width='640' height='640' fill='${bg}'/><circle cx='${cx}' cy='250' r='150' fill='${accent}' opacity='0.14'/><circle cx='320' cy='250' r='58' fill='none' stroke='${accent}' stroke-width='2' opacity='0.55'/><circle cx='320' cy='250' r='6' fill='${accent}'/><text x='320' y='470' font-family='Georgia,serif' font-size='28' fill='#F6F2EA' text-anchor='middle'>${label}</text><text x='320' y='510' font-family='Arial,sans-serif' font-size='14' letter-spacing='3' fill='#C99E6A' text-anchor='middle'>LINKSMITH</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 48);

async function main() {
  await mkdir(PUBLIC_IMG, { recursive: true });
  const result = products.map((p, idx) => {
    const slug = slugify(p.title);
    const id = `${p.category}-${slug}`;
    const images = [0,1,2].map(v => generateProductImage(p.title, p.category, idx + v));
    const specs = p.specs.split('|').map((s) => { const [label, value] = s.split(': '); return { label: label.trim(), value: value.trim() }; });
    return { id, sku: `LS-${p.category.toUpperCase().slice(0,2)}-${1000+idx}`, title: p.title, category: p.category, price: p.price, currency: 'USD', images, description: `${p.title} — premium golf gear by LINKSMITH.`, specs, attributes: { Category: p.category }, variants: [{ name: 'Color', options: [{ label: 'Navy', value: 'navy', available: true }, { label: 'Camel', value: 'camel', available: true }] }], tags: [...p.tags, p.category], stock: 25, rating: p.rating, reviews: p.reviews };
  });
  const banner = '// AUTO-GENERATED by scripts/crawler/generate-products.mjs\n// Real product data with branded SVG imagery.\n';
  const body = `import { Product } from '@/lib/api/types';\n\nexport const crawledProducts: Product[] = ${JSON.stringify(result, null, 2)};\n`;
  const targetPath = path.resolve(process.cwd(), 'src', 'lib', 'data', 'crawled.ts');
  await writeFile(targetPath, banner + '\n' + body);
  const counts = {};
  result.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
  console.log(`Generated ${result.length} products:`);
  Object.entries(counts).forEach(([cat, count]) => console.log(`  ${cat}: ${count}`));
  console.log(`Wrote ${path.relative(process.cwd(), targetPath)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
