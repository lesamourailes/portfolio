// Генератор OG-превью public/og.png (1200×630). Впечатывает слоган в картинку —
// её показывают Telegram/соцсети. При смене слогана в hero — перегенерировать:
//   node scripts/make-og.mjs
import sharp from 'sharp';

const W = 1200, H = 630;
const BG = '#0d0d0f', BAR = '#ee5f10', WHITE = '#f4f3f0', GRAY = '#9d9da6', ACCENT = '#ee5f10';
const FONT = 'Inter, Segoe UI, Arial, sans-serif';

// Слоган берём из hero (en). При изменении tagline.en в content.ts — обновить здесь.
const TAGLINE = 'From idea to multiplied revenue';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect x="0" y="0" width="15" height="${H}" fill="${BAR}"/>
  <text x="78" y="152" font-family="${FONT}" font-weight="800" font-size="96" letter-spacing="-2">
    <tspan fill="#ffffff">A</tspan><tspan fill="${ACCENT}">M</tspan>
  </text>
  <text x="78" y="384" font-family="${FONT}" font-weight="800" font-size="74" letter-spacing="-2" fill="${WHITE}">Artur Markarian</text>
  <text x="80" y="440" font-family="${FONT}" font-weight="400" font-size="34" fill="${GRAY}">Head of Product</text>
  <text x="80" y="500" font-family="${FONT}" font-weight="500" font-size="30" fill="${ACCENT}">${TAGLINE}</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('public/og.png пересобран, слоган:', TAGLINE);
