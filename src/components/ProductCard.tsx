import React from 'react';
import { Link } from 'react-router-dom';
import { TrackedProduct } from '../types';
import DealBadge from './DealBadge';

interface ProductCardProps {
  product: TrackedProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="card-glow block rounded-2xl p-4 transition hover:border-sky-400"
    >
      <div className="flex items-center gap-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-16 w-16 rounded-xl object-cover bg-slate-800"
        />
        <div className="flex-1">
          <p className="font-display text-lg text-white">{product.name}</p>
          <p className="text-sm text-slate-400">{new URL(product.url).hostname}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-white">
            {product.currency} {product.currentPrice.toFixed(2)}
          </p>
          <DealBadge product={product} />
        </div>
      </div>
    </Link>
  );
}
