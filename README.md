# AlphaSignals — Trading Tips Landing Page

A clean Next.js 15 + Tailwind CSS landing page focused on converting users to a Telegram channel.

## Tech
- Next.js (App Router, TypeScript)
- Tailwind CSS
- Deployed on Vercel

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Configure
- Update `src/config/site.ts` for brand name, URLs, and social links
- Replace `siteConfig.telegramUrl` with your Telegram channel link

## Deploy to Vercel
```bash
npm run build
```
Push to Git and import the repo to Vercel. Or use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## License
MIT
