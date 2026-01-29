import React, { useState } from 'react';
import { scrapeProduct } from '../services/scraper';
import { TrackedProduct } from '../types';

interface AddProductFormProps {
  onAdd: (product: TrackedProduct) => void;
}

export default function AddProductForm({ onAdd }: AddProductFormProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!url) return;
    setLoading(true);
    try {
      const result = await scrapeProduct(url);
      const product: TrackedProduct = {
        id: `${Date.now()}`,
        url,
        name: result.name,
        imageUrl: result.imageUrl,
        currentPrice: result.price,
        currency: result.currency,
        priceHistory: [{ date: new Date().toISOString(), price: result.price }],
        targetPrice: null,
        addedAt: new Date().toISOString()
      };
      onAdd(product);
      setUrl('');
    } catch {
      alert('Unable to scrape this product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card-glow rounded-2xl p-4 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <input
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Paste a product URL"
        />
        <button
          type="submit"
          className="rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950"
          disabled={loading}
        >
          {loading ? 'Tracking...' : 'Track'}
        </button>
      </div>
    </form>
  );
}
