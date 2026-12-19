# Abdul Rasheed Talal — portfolio

Astro static site, Signal Ink light + dark, same stack as bytellia.com.
Target: https://abdulrasheedtalal.bytellia.com (Cloudflare Workers).

## Develop
npm install
npm run dev

## Build and deploy
npm run build
npx wrangler deploy

Icons and OG image generate at build time (prebuild script); binaries are not committed.
Design rules: DESIGN.md + antislop skills in .agents/skills (see AGENTS.md).
