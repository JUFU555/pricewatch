import fs from 'fs';
import cron from 'node-cron';
import { scrapeUrl } from './scraper';

export function scheduleRechecks(dataPath: string) {
  cron.schedule('0 */6 * * *', async () => {
    if (!fs.existsSync(dataPath)) return;
    const raw = fs.readFileSync(dataPath, 'utf-8');
    let products: any[] = [];
    try {
      products = JSON.parse(raw);
    } catch {
      products = [];
    }

    const updated = [];
    for (const product of products) {
      try {
        const result = await scrapeUrl(product.url);
        const history = product.priceHistory || [];
        history.push({ date: new Date().toISOString(), price: result.price });
        updated.push({
          ...product,
          name: result.name || product.name,
          imageUrl: result.imageUrl || product.imageUrl,
          currentPrice: result.price,
          currency: result.currency,
          priceHistory: history
        });
      } catch {
        updated.push(product);
      }
    }

    fs.writeFileSync(dataPath, JSON.stringify(updated, null, 2));
  });
}
