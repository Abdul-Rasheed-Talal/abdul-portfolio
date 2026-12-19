// Generate PNG icons + OG image from SVG sources at build time (binaries not in git).
// Mark: AR Refined B (A roof + byte-block R bowl, straight leg), picked 2026-12-19 — same byte-block soul as Bytellia.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
const favicon = readFileSync('public/favicon.svg');
for (const size of [180, 192, 512]) {
  await sharp(favicon).resize(size, size).png().toFile(`public/icon-${size}.png`);
}
// Always regenerate so the OG mark never goes stale against the logo.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0A0A0A"/><g transform="translate(90,215) scale(2.1)"><path d="M12 84 L33 12 L45 12 L29 84 Z" fill="#FAFAF9"/><rect x="24" y="50" width="27" height="11" rx="3" fill="#A3E635"/><rect x="57" y="12" width="11" height="72" rx="3" fill="#FAFAF9"/><rect x="72" y="12" width="16" height="13" rx="4" fill="#FAFAF9"/><rect x="72" y="31" width="16" height="12" rx="4" fill="#FAFAF9"/><rect x="75" y="49" width="11" height="35" rx="3" fill="#A3E635"/></g><text x="320" y="315" font-family="sans-serif" font-size="84" font-weight="700" fill="#FAFAF9">abdul rasheed talal</text><text x="324" y="385" font-family="sans-serif" font-size="36" fill="#A3A3A3">Co-founder &amp; CEO, Bytellia · Full-stack developer</text></svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-image.png');
console.log('icons generated');
