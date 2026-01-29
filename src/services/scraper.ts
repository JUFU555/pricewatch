export interface ScrapeResult {
  name: string;
  price: number;
  imageUrl: string;
  currency: string;
}

export async function scrapeProduct(url: string): Promise<ScrapeResult> {
  const response = await fetch('/api/scrape', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url })
  });

  if (!response.ok) {
    throw new Error('Scrape failed');
  }

  return response.json();
}

export async function fetchProducts() {
  const response = await fetch('/api/products');
  if (!response.ok) return [];
  return response.json();
}
