import axios from 'axios';
import cheerio from 'cheerio';

const priceSelectors = [
  '[itemprop="price"]',
  '.price',
  '#priceblock',
  '#priceblock_ourprice',
  '#priceblock_dealprice',
  '.product-price',
  '.price-current'
];

const nameSelectors = ['h1', '[itemprop="name"]', '.product-title', '.product-name'];
const imageSelectors = ['img#landingImage', '.product-image img', '.primary-image img', 'img'];

function extractPrice(text: string): number {
  const match = text.replace(/,/g, '').match(/(\d+\.\d{2})/);
  if (!match) return 0;
  return Number.parseFloat(match[1]);
}

export async function scrapeUrl(url: string) {
  const response = await axios.get(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PriceWatch/1.0)' }
  });
  const $ = cheerio.load(response.data);

  let priceText = '';
  for (const selector of priceSelectors) {
    const found = $(selector).first().text().trim();
    if (found) {
      priceText = found;
      break;
    }
  }

  if (!priceText) {
    const regexMatch = response.data.match(/\$\s*\d+(?:\.\d{2})?/);
    priceText = regexMatch ? regexMatch[0] : '';
  }

  let name = '';
  for (const selector of nameSelectors) {
    const found = $(selector).first().text().trim();
    if (found) {
      name = found;
      break;
    }
  }

  let imageUrl = '';
  for (const selector of imageSelectors) {
    const found = $(selector).first().attr('src');
    if (found) {
      imageUrl = found;
      break;
    }
  }

  return {
    name: name || 'Unknown Product',
    price: extractPrice(priceText || '0'),
    imageUrl: imageUrl || 'https://placehold.co/200x200',
    currency: priceText.includes('$') ? '$' : 'USD'
  };
}
