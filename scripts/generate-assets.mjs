// Generates editorial SVG garment illustrations for Alrey Boutique products.
// Each product gets a silhouette matching its category + a palette matching its colors.
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '../src/assets/products');
mkdirSync(OUT, { recursive: true });

// Palette per product slug — [bg, garment, garmentDark, accent, line]
const PALETTES = {
  'elegant-black-evening-dress':  ['#1a1a1a', '#0a0a0a', '#2a2a2a', '#c9a96a', '#c9a96a'],
  'powder-blue-belted-blazer-set': ['#dce4ec', '#8fa9c4', '#6d88a8', '#2a3a4a', '#2a3a4a'],
  'luxe-radiance-metallic-gown':  ['#2a2520', '#c9a96a', '#a8884a', '#f2e4c8', '#c9a96a'],
  'ivory-silk-column-dress':      ['#f5efe4', '#faf5ec', '#e0d5c0', '#c9a96a', '#8a7a5a'],
  'emerald-velvet-wrap-gown':     ['#0f2a1f', '#1f4d38', '#143a28', '#c9a96a', '#c9a96a'],
  'rose-quartz-floral-midi':      ['#f5e6e8', '#d8a0a8', '#c08090', '#8a4a5a', '#8a4a5a'],
  'noir-satin-cami-dress':        ['#1a1a1a', '#0d0d0d', '#2a2a2a', '#8a7a5a', '#5a5040'],
  'golden-hour-two-piece':        ['#2a2218', '#c9a96a', '#a8884a', '#f2e4c8', '#c9a96a'],
  'scarlet-off-shoulder-gown':    ['#2a0f0f', '#8f1d1d', '#6a1515', '#c9a96a', '#c9a96a'],
  'midnight-sequin-top':          ['#0f0f1a', '#1f1f3a', '#0a0a1a', '#c9a96a', '#8a8ab0'],
  'champagne-wrap-blouse':        ['#f5efe4', '#e8d5b8', '#d0b890', '#8a6a3a', '#8a6a3a'],
  'bordeaux-tailored-blazer':     ['#1f1416', '#5c1f1f', '#3a1416', '#c9a96a', '#c9a96a'],
};

// Silhouette paths for each category (viewBox 600x800)
const SILHOUETTES = {
  gown: `
    <!-- gown silhouette -->
    <path d="M 300 140
             C 280 140, 270 155, 272 175
             C 274 195, 268 210, 260 230
             C 250 260, 240 280, 235 300
             C 230 320, 228 340, 230 360
             L 370 360
             C 372 340, 370 320, 365 300
             C 360 280, 350 260, 340 230
             C 332 210, 326 195, 328 175
             C 330 155, 320 140, 300 140 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- skirt -->
    <path d="M 230 360
             C 200 420, 180 520, 175 640
             C 173 680, 172 720, 175 760
             L 425 760
             C 428 720, 427 680, 425 640
             C 420 520, 400 420, 370 360 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- waist detail -->
    <path d="M 230 360 Q 300 380 370 360" fill="none" stroke="{accent}" stroke-width="3"/>
    <!-- train suggestion -->
    <path d="M 175 640 Q 300 680 425 640 L 425 680 Q 300 720 175 680 Z" fill="{gDark}" opacity="0.5"/>
  `,
  dress: `
    <!-- dress silhouette -->
    <path d="M 300 140
             C 282 140, 272 155, 274 175
             C 276 195, 270 210, 262 230
             C 252 260, 245 280, 242 300
             L 358 300
             C 355 280, 348 260, 338 230
             C 330 210, 324 195, 326 175
             C 328 155, 318 140, 300 140 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- flared skirt -->
    <path d="M 242 300
             C 220 360, 200 440, 195 540
             C 193 570, 192 600, 195 620
             L 405 620
             C 408 600, 407 570, 405 540
             C 400 440, 380 360, 358 300 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- waist seam -->
    <path d="M 242 300 Q 300 320 358 300" fill="none" stroke="{accent}" stroke-width="2.5"/>
  `,
  'two-piece': `
    <!-- blazer -->
    <path d="M 300 130
             C 278 130, 265 150, 270 175
             C 273 195, 268 210, 258 235
             C 245 270, 240 300, 242 330
             L 358 330
             C 360 300, 355 270, 342 235
             C 332 210, 327 195, 330 175
             C 335 150, 322 130, 300 130 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- lapel -->
    <path d="M 285 145 L 300 200 L 315 145" fill="none" stroke="{accent}" stroke-width="2.5"/>
    <!-- trouser -->
    <path d="M 255 340
             C 245 400, 240 500, 238 620
             L 285 620
             L 290 430
             L 310 430
             L 315 620
             L 362 620
             C 360 500, 355 400, 345 340 Z"
          fill="{gDark}" stroke="{line}" stroke-width="2"/>
    <!-- belt -->
    <rect x="255" y="330" width="90" height="14" fill="{accent}" opacity="0.85"/>
  `,
  top: `
    <!-- cami/singlet top -->
    <path d="M 275 145
             C 285 140, 315 140, 325 145
             L 335 165
             C 340 200, 345 240, 350 280
             C 355 310, 358 340, 358 360
             L 242 360
             C 242 340, 245 310, 250 280
             C 255 240, 260 200, 265 165 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- neckline -->
    <path d="M 275 145 Q 300 165 325 145" fill="none" stroke="{accent}" stroke-width="2.5"/>
    <!-- straps -->
    <line x1="285" y1="140" x2="280" y2="120" stroke="{line}" stroke-width="4"/>
    <line x1="315" y1="140" x2="320" y2="120" stroke="{line}" stroke-width="4"/>
    <!-- sequin texture suggestion -->
    <circle cx="285" cy="200" r="3" fill="{accent}" opacity="0.6"/>
    <circle cx="315" cy="220" r="2.5" fill="{accent}" opacity="0.5"/>
    <circle cx="295" cy="250" r="2" fill="{accent}" opacity="0.4"/>
    <circle cx="325" cy="270" r="3" fill="{accent}" opacity="0.5"/>
    <circle cx="275" cy="290" r="2.5" fill="{accent}" opacity="0.4"/>
  `,
  outerwear: `
    <!-- blazer -->
    <path d="M 300 130
             C 275 130, 260 155, 268 185
             C 272 210, 265 235, 255 265
             C 240 305, 235 360, 238 420
             L 362 420
             C 365 360, 360 305, 345 265
             C 335 235, 328 210, 332 185
             C 340 155, 325 130, 300 130 Z"
          fill="{g}" stroke="{line}" stroke-width="2"/>
    <!-- lapel -->
    <path d="M 280 145 L 300 220 L 320 145" fill="none" stroke="{accent}" stroke-width="3"/>
    <!-- buttons -->
    <circle cx="300" cy="280" r="5" fill="{accent}"/>
    <circle cx="300" cy="320" r="5" fill="{accent}"/>
    <!-- pocket square -->
    <rect x="318" y="240" width="14" height="14" fill="{accent}" opacity="0.7" transform="rotate(15 325 247)"/>
  `,
};

function wrap(inner, palette, label) {
  const [bg, g, gDark, accent, line] = palette;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="${gDark}"/>
    </linearGradient>
    <linearGradient id="garment" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${g}"/>
      <stop offset="100%" stop-color="${gDark}"/>
    </linearGradient>
    <radialGradient id="vignette" cx="50%" cy="45%" r="75%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.04)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.25)"/>
    </radialGradient>
  </defs>
  <rect width="600" height="800" fill="url(#bg)"/>
  <rect width="600" height="800" fill="url(#vignette)"/>
  <!-- ghost mannequin / figure hint -->
  <ellipse cx="300" cy="150" rx="55" ry="65" fill="${gDark}" opacity="0.3"/>
  <path d="M 250 120 Q 300 100 350 120 L 350 180 Q 300 200 250 180 Z" fill="${gDark}" opacity="0.3"/>
  <g transform="translate(0,0)">
    ${inner
      .replace(/\{gDark\}/g, gDark)
      .replace(/\{g\}/g, 'url(#garment)')
      .replace(/\{accent\}/g, accent)
      .replace(/\{line\}/g, line)}
  </g>
  <!-- label -->
  <text x="300" y="785" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="22" font-style="italic" letter-spacing="4"
        fill="${accent}" opacity="0.85">${label}</text>
</svg>`;
  return svg;
}

const PRODUCTS = [
  { slug: 'elegant-black-evening-dress', category: 'gown', label: 'Evening Gown' },
  { slug: 'powder-blue-belted-blazer-set', category: 'two-piece', label: 'Two-Piece Set' },
  { slug: 'luxe-radiance-metallic-gown', category: 'gown', label: 'Metallic Gown' },
  { slug: 'ivory-silk-column-dress', category: 'dress', label: 'Column Dress' },
  { slug: 'emerald-velvet-wrap-gown', category: 'gown', label: 'Velvet Gown' },
  { slug: 'rose-quartz-floral-midi', category: 'dress', label: 'Floral Midi' },
  { slug: 'noir-satin-cami-dress', category: 'dress', label: 'Satin Cami' },
  { slug: 'golden-hour-two-piece', category: 'two-piece', label: 'Two-Piece Set' },
  { slug: 'scarlet-off-shoulder-gown', category: 'gown', label: 'Organza Gown' },
  { slug: 'midnight-sequin-top', category: 'top', label: 'Sequin Top' },
  { slug: 'champagne-wrap-blouse', category: 'top', label: 'Wrap Blouse' },
  { slug: 'bordeaux-tailored-blazer', category: 'outerwear', label: 'Tailored Blazer' },
];

let count = 0;
for (const p of PRODUCTS) {
  const palette = PALETTES[p.slug];
  const sil = SILHOUETTES[p.category];
  if (!palette || !sil) {
    console.warn('Missing palette or silhouette for', p.slug);
    continue;
  }
  // Generate front and back variants (back has slightly different label + mirrored feel)
  for (const variant of ['front', 'back']) {
    const svg = wrap(sil, palette, variant === 'front' ? p.label : `${p.label} · Back`);
    const filename = `${p.slug}-${variant}.svg`;
    writeFileSync(join(OUT, filename), svg);
    count++;
  }
}

// Collections
const COLLECTIONS = [
  { slug: 'evening-gowns', palette: PALETTES['emerald-velvet-wrap-gown'], sil: SILHOUETTES.gown, label: 'Evening Gowns' },
  { slug: 'cocktail-dresses', palette: PALETTES['rose-quartz-floral-midi'], sil: SILHOUETTES.dress, label: 'Cocktail Dresses' },
  { slug: 'two-piece-sets', palette: PALETTES['powder-blue-belted-blazer-set'], sil: SILHOUETTES['two-piece'], label: 'Two-Piece Sets' },
];
const COL_OUT = join(__dirname, '../src/assets/collections');
mkdirSync(COL_OUT, { recursive: true });
for (const c of COLLECTIONS) {
  const svg = wrap(c.sil, c.palette, c.label);
  writeFileSync(join(COL_OUT, `${c.slug}.svg`), svg);
  count++;
}

// Hero — wide banner with multiple silhouettes
const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1200" width="2000" height="1200">
  <defs>
    <linearGradient id="heroBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0e0d0b"/>
      <stop offset="50%" stop-color="#1a1712"/>
      <stop offset="100%" stop-color="#0e0d0b"/>
    </linearGradient>
    <linearGradient id="heroGlow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9a96a" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#c9a96a" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="2000" height="1200" fill="url(#heroBg)"/>
  <rect width="2000" height="800" fill="url(#heroGlow)"/>
  <!-- floor line -->
  <rect x="0" y="900" width="2000" height="1" fill="#c9a96a" opacity="0.2"/>
  <!-- three garment silhouettes -->
  <g transform="translate(400,280) scale(0.9)">
    <ellipse cx="300" cy="150" rx="60" ry="75" fill="#1f1a14"/>
    <path d="M 230 360 C 200 420 180 520 175 640 L 425 640 L 425 760 L 175 760 C 172 720 173 680 175 640 C 180 520 200 420 230 360 Z" fill="#c9a96a" opacity="0.85"/>
    <path d="M 230 360 C 250 320 350 320 370 360 L 370 380 C 350 400 250 400 230 380 Z" fill="#a8884a" opacity="0.9"/>
  </g>
  <g transform="translate(850,240) scale(0.95)">
    <ellipse cx="300" cy="150" rx="65" ry="80" fill="#1f1a14"/>
    <path d="M 275 145 C 285 140 315 140 325 145 L 335 165 C 340 200 345 240 350 280 C 355 310 358 340 358 360 L 242 360 C 242 340 245 310 250 280 C 255 240 260 200 265 165 Z" fill="#d8c8a8" opacity="0.85"/>
    <path d="M 275 145 Q 300 165 325 145" fill="none" stroke="#8a6a3a" stroke-width="3"/>
  </g>
  <g transform="translate(1300,290) scale(0.9)">
    <ellipse cx="300" cy="150" rx="60" ry="75" fill="#1f1a14"/>
    <path d="M 300 130 C 275 130 260 155 268 185 C 272 210 265 235 255 265 C 240 305 235 360 238 420 L 362 420 C 365 360 360 305 345 265 C 335 235 328 210 332 185 C 340 155 325 130 300 130 Z" fill="#5c1f1f" opacity="0.9"/>
    <path d="M 280 145 L 300 220 L 320 145" fill="none" stroke="#c9a96a" stroke-width="3"/>
    <circle cx="300" cy="280" r="5" fill="#c9a96a"/>
    <circle cx="300" cy="320" r="5" fill="#c9a96a"/>
  </g>
  <!-- subtle particles -->
  <circle cx="600" cy="500" r="2" fill="#c9a96a" opacity="0.4"/>
  <circle cx="1100" cy="400" r="1.5" fill="#c9a96a" opacity="0.3"/>
  <circle cx="1500" cy="600" r="2.5" fill="#c9a96a" opacity="0.4"/>
  <circle cx="900" cy="700" r="1.5" fill="#c9a96a" opacity="0.3"/>
  <circle cx="500" cy="300" r="1.5" fill="#c9a96a" opacity="0.4"/>
  <circle cx="1400" cy="350" r="2" fill="#c9a96a" opacity="0.3"/>
</svg>`;
writeFileSync(join(__dirname, '../src/assets/pages/hero.svg'), heroSvg);
count++;

// About / services / contact images
const pageImages = [
  { slug: 'alrey-store-v2', palette: PALETTES['ivory-silk-column-dress'], sil: SILHOUETTES.dress, label: 'The Boutique' },
  { slug: 'alrey-styling-v2', palette: PALETTES['champagne-wrap-blouse'], sil: SILHOUETTES.top, label: 'Styling Session' },
  { slug: 'alrey-alterations-v2', palette: PALETTES['noir-satin-cami-dress'], sil: SILHOUETTES.dress, label: 'Alterations' },
  { slug: 'alrey-bridal-v2', palette: PALETTES['luxe-radiance-metallic-gown'], sil: SILHOUETTES.gown, label: 'Bridal' },
];
const PAGE_OUT = join(__dirname, '../src/assets/pages');
mkdirSync(PAGE_OUT, { recursive: true });
for (const p of pageImages) {
  const svg = wrap(p.sil, p.palette, p.label);
  writeFileSync(join(PAGE_OUT, `${p.slug}.svg`), svg);
  count++;
}

// Instagram grid — 6 abstract fashion-ish images
const IG_OUT = join(__dirname, '../src/assets/pages');
const igPalettes = [
  PALETTES['scarlet-off-shoulder-gown'],
  PALETTES['emerald-velvet-wrap-gown'],
  PALETTES['golden-hour-two-piece'],
  PALETTES['rose-quartz-floral-midi'],
  PALETTES['midnight-sequin-top'],
  PALETTES['bordeaux-tailored-blazer'],
];
const igSils = ['gown', 'dress', 'two-piece', 'dress', 'top', 'outerwear'];
for (let i = 0; i < 6; i++) {
  const svg = wrap(SILHOUETTES[igSils[i]], igPalettes[i], `@alreyboutique · ${i + 1}`);
  writeFileSync(join(IG_OUT, `instagram-${i + 1}.svg`), svg);
  count++;
}

console.log(`Generated ${count} SVG assets`);
