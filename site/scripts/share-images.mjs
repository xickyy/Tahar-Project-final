// Builds the link-preview ("share") images and the icon files.
// Run from the site folder after changing photos, the phone number or the review count:
//   node scripts/share-images.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = fs.readFileSync(path.join(root, 'src/data/business.ts'), 'utf8');
const pick = (re) => src.match(re)?.[1] ?? '';
const phone = pick(/phoneDisplay:\s*'([^']+)'/) || '(661) 202-8255';
const rating = pick(/rating:\s*'([^']+)'/) || '5.0';
const count = pick(/reviewCount:\s*(\d+)/) || '94';

const W = 1200, H = 630;
const star = (x, y) => `<path transform="translate(${x} ${y}) scale(1.5)" fill="#f5b301" d="M12 1.5l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L12 18l-6.5 3.4 1.3-7.2L1.5 9.1l7.3-1z"/>`;
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
  <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#12161c" stop-opacity=".97"/><stop offset=".5" stop-color="#12161c" stop-opacity=".9"/>
    <stop offset=".78" stop-color="#12161c" stop-opacity=".35"/><stop offset="1" stop-color="#12161c" stop-opacity=".05"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="14" height="${H}" fill="#c1272d"/>
  <g transform="translate(70 62) scale(1.5)"><path d="M32 6 4 25v7h5v26h46V32h5v-7L32 6Z" fill="#c1272d"/><path d="M16 34h32v5H16zm0 8h32v5H16zm0 8h32v8H16z" fill="#fff"/></g>
  <text x="182" y="118" fill="#fff" font-size="62" font-weight="800" letter-spacing="3">TAHAR</text>
  <text x="184" y="150" fill="#d7dbe2" font-size="21" font-weight="600" letter-spacing="4.5">GARAGE DOOR SERVICES</text>
  <text x="70" y="270" fill="#fff" font-size="64" font-weight="800">Garage Door Repair</text>
  <text x="70" y="326" fill="#e8eaee" font-size="33" font-weight="500">Palmdale · Lancaster · Antelope Valley</text>
  ${[0, 1, 2, 3, 4].map((i) => star(70 + i * 42, 372)).join('')}
  <text x="292" y="401" fill="#fff" font-size="30" font-weight="700">${rating} on Google · ${count} reviews</text>
  <rect x="70" y="440" width="430" height="92" rx="14" fill="#c1272d"/>
  <text x="285" y="502" fill="#fff" font-size="46" font-weight="800" text-anchor="middle">${phone}</text>
  <text x="70" y="584" fill="#fff" font-size="25" font-weight="600">No service call fee · Free estimates</text>
</svg>`;

const photos = path.join(root, 'src/assets/photos');
const out = path.join(root, 'public/share');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(photos).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
  await sharp(path.join(photos, f)).rotate().resize(W, H, { fit: 'cover', position: 'attention' })
    .composite([{ input: Buffer.from(overlay) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(out, f.replace(/\.\w+$/, '.jpg')));
}

// Icons, all drawn from public/favicon.svg
const svg = fs.readFileSync(path.join(root, 'public/favicon.svg'));
const png = (size) => sharp(svg, { density: 600 }).resize(size, size).png().toBuffer();
fs.writeFileSync(path.join(root, 'public/favicon-48.png'), await png(48));
fs.writeFileSync(path.join(root, 'public/favicon-192.png'), await png(192));
fs.writeFileSync(path.join(root, 'public/icon-512.png'), await png(512));
// iPhones round the corners themselves, so this one is a full square.
const square = Buffer.from(svg.toString().replace('rx="12"', 'rx="0"'));
fs.writeFileSync(path.join(root, 'public/apple-touch-icon.png'), await sharp(square, { density: 600 }).resize(180, 180).png().toBuffer());
// favicon.ico holding one 48px PNG
const p48 = await png(48);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head[6] = 48; head[7] = 48; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(p48.length, 14); head.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(root, 'public/favicon.ico'), Buffer.concat([head, p48]));
console.log('share images:', fs.readdirSync(out).length, '· icons written');
