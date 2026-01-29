import React, { useEffect, useState } from 'react';
import AddProductForm from '../components/AddProductForm';
import ProductCard from '../components/ProductCard';
import { addProduct, getProducts, saveProducts } from '../services/storage';
import { TrackedProduct } from '../types';

export default function Dashboard() {
  const [products, setProducts] = useState<TrackedProduct[]>([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const handleAdd = (product: TrackedProduct) => {
    addProduct(product);
    setProducts(getProducts());
  };

  const handleSync = () => {
    setProducts(getProducts());
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-sky-300">PriceWatch</p>
          <h1 className="font-display text-3xl md:text-4xl">Track prices before you buy</h1>
          <p className="mt-2 text-sm text-slate-400 max-w-xl">
            Paste a product URL and PriceWatch keeps a local price history + deal rating.
          </p>
        </div>
        <button
          onClick={handleSync}
          className="rounded-full border border-slate-700 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300"
        >
          Refresh
        </button>
      </header>

      <div className="mt-8">
        <AddProductForm onAdd={handleAdd} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {products.length === 0 && (
          <p className="text-slate-400">No products tracked yet. Add your first URL above.</p>
        )}
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
