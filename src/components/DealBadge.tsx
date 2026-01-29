import React from 'react';
import { TrackedProduct } from '../types';

interface DealBadgeProps {
  product: TrackedProduct;
}

export default function DealBadge({ product }: DealBadgeProps) {
  const prices = product.priceHistory.map((point) => point.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const avg = prices.reduce((sum, price) => sum + price, 0) / prices.length;

  let label = 'Average';
  let color = 'bg-yellow-400 text-slate-900';

  if (product.currentPrice <= min) {
    label = 'Good Deal';
    color = 'bg-emerald-400 text-slate-950';
  } else if (product.currentPrice >= max) {
    label = 'Overpriced';
    color = 'bg-rose-500 text-white';
  } else if (product.currentPrice <= avg * 0.95) {
    label = 'Below Avg';
    color = 'bg-emerald-400 text-slate-950';
  }

  return <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{label}</span>;
}
