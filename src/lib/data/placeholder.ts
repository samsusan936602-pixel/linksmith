function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Palette-locked, self-contained SVG placeholders (offline, no broken images).
// Real supplier / royalty-free product photography replaces these before launch
// via the crawler import pipeline (schema keeps an images[] slot per SKU).
export function productImage(label: string, bg: string, variant = 0): string {
  const accents = ['#C99E6A', '#F6F2EA', '#33507A'];
  const accent = accents[variant % 3];
  const cx = [300, 230, 370][variant % 3];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='640'>
    <rect width='640' height='640' fill='${bg}'/>
    <circle cx='${cx}' cy='250' r='150' fill='${accent}' opacity='0.14'/>
    <circle cx='320' cy='250' r='58' fill='none' stroke='${accent}' stroke-width='2' opacity='0.55'/>
    <circle cx='320' cy='250' r='6' fill='${accent}'/>
    <text x='320' y='470' font-family='Georgia,serif' font-size='31' fill='#F6F2EA' text-anchor='middle'>${escapeXml(label)}</text>
    <text x='320' y='510' font-family='Arial,sans-serif' font-size='14' letter-spacing='3' fill='#C99E6A' text-anchor='middle'>LINKSMITH</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Editorial / lifestyle band imagery placeholder.
export function sceneImage(label: string, bg = '#1B2A41'): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
    <rect width='800' height='600' fill='${bg}'/>
    <path d='M0 470 Q200 400 400 460 T800 440 V600 H0 Z' fill='#33507A' opacity='0.5'/>
    <path d='M0 520 Q220 470 440 520 T800 500 V600 H0 Z' fill='#C99E6A' opacity='0.35'/>
    <circle cx='650' cy='150' r='60' fill='#C99E6A' opacity='0.5'/>
    <text x='60' y='330' font-family='Georgia,serif' font-size='40' fill='#F6F2EA'>${escapeXml(label)}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
