# PriceWatch

PriceWatch is a local-first product price tracker with a lightweight scraper backend and a clean price history dashboard.

## Features
- Track product URLs and capture current price
- Deal badge (good/average/overpriced) based on history
- Detailed product view with price chart
- Target price alerts (stored locally)
- Backend scraper with scheduled rechecks

## Tech Stack
- React + Vite + TypeScript
- Tailwind CSS
- Recharts
- Express + Cheerio + Axios
- node-cron for scheduled checks

## Quick Start
```bash
npm install
npm run dev
```

This runs both the Vite frontend and the Express scraper.

## API
- `POST /api/scrape` — `{ url }` → `{ name, price, imageUrl, currency }`
- `GET /api/products` — returns stored products list

## Notes
- Scraping reliability varies by site; some sites block bots.
- Scheduler runs every 6 hours and updates `server/data.json`.
