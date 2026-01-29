import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { scrapeUrl } from './scraper';
import { scheduleRechecks } from './scheduler';

const app = express();
const PORT = 4000;
const dataPath = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

function readProducts() {
  if (!fs.existsSync(dataPath)) {
    return [];
  }
  const raw = fs.readFileSync(dataPath, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeProducts(products: any[]) {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
}

app.get('/api/products', (_req, res) => {
  res.json(readProducts());
});

app.post('/api/scrape', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL required' });

  try {
    const result = await scrapeUrl(url);
    const products = readProducts();
    const existing = products.find((item: any) => item.url === url);

    const product = {
      id: existing?.id || `${Date.now()}`,
      url,
      name: result.name,
      imageUrl: result.imageUrl,
      currentPrice: result.price,
      currency: result.currency,
      priceHistory: existing?.priceHistory || [{ date: new Date().toISOString(), price: result.price }],
      targetPrice: existing?.targetPrice || null,
      addedAt: existing?.addedAt || new Date().toISOString()
    };

    const next = [product, ...products.filter((item: any) => item.url !== url)];
    writeProducts(next);

    res.json({
      name: product.name,
      price: product.currentPrice,
      imageUrl: product.imageUrl,
      currency: product.currency
    });
  } catch (error) {
    res.status(500).json({ error: 'Scrape failed' });
  }
});

app.listen(PORT, () => {
  console.log(`PriceWatch server running on ${PORT}`);
  scheduleRechecks(dataPath);
});
