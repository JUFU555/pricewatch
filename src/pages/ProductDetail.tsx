import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AlertSetup from '../components/AlertSetup';
import DealBadge from '../components/DealBadge';
import PriceChart from '../components/PriceChart';
import { getProducts, updateProduct } from '../services/storage';
import { TrackedProduct } from '../types';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<TrackedProduct | null>(null);

  useEffect(() => {
    const found = getProducts().find((item) => item.id === id);
    setProduct(found || null);
  }, [id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-slate-400">Product not found.</p>
        <button className="mt-4 text-sky-300" onClick={() => navigate('/')}>Back</button>
      </div>
    );
  }

  const handleUpdate = (updated: TrackedProduct) => {
    updateProduct(updated);
    setProduct(updated);
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <button className="text-sm text-slate-400" onClick={() => navigate('/')}>
        ← Back to dashboard
      </button>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-40 w-40 rounded-2xl object-cover bg-slate-800"
        />
        <div className="flex-1">
          <p className="font-display text-2xl text-white">{product.name}</p>
          <p className="text-sm text-slate-400">{product.url}</p>
          <div className="mt-4 flex items-center gap-4">
            <p className="text-2xl font-semibold text-white">
              {product.currency} {product.currentPrice.toFixed(2)}
            </p>
            <DealBadge product={product} />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-[2fr_1fr]">
        <div className="card-glow rounded-2xl p-4">
          <h2 className="font-display text-lg">Price history</h2>
          <PriceChart history={product.priceHistory} currency={product.currency} />
        </div>
        <AlertSetup product={product} onUpdate={handleUpdate} />
      </div>
    </div>
  );
}
