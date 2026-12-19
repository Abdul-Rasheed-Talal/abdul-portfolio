// Generate PNG icons + OG image from SVG sources at build time (binaries not in git).
import sharp from 'sharp';
import { readFileSync, existsSync } from 'node:fs';
const favicon = readFileSync('public/favicon.svg');
for (const size of [180, 192, 512]) {
  await sharp(favicon).resize(size, size).png().toFile(`public/icon-${size}.png`);
}
if (!existsSync('public/og-image.png')) {
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0A0A0A"/><g transform="translate(90,215) scale(4.2)"><rect x="33" y="7" width="7" height="34" rx="2" fill="#FAFAF9"/><rect x="12" y="7" width="17" height="13" rx="3" fill="#A3E635"/><rect x="11" y="24" width="20" height="17" rx="3" fill="#FAFAF9"/></g><text x="320" y="315" font-family="sans-serif" font-size="84" font-weight="700" fill="#FAFAF9">abdul rasheed talal</text><text x="324" y="385" font-family="sans-serif" font-size="36" fill="#A3A3A3">Co-founder, Bytellia · Full-stack developer</text></svg>`;
  await sharp(Buffer.from(og)).png().toFile('public/og-image.png');
}
console.log('icons generated');
