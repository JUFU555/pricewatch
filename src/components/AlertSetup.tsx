import React, { useState } from 'react';
import { TrackedProduct } from '../types';

interface AlertSetupProps {
  product: TrackedProduct;
  onUpdate: (product: TrackedProduct) => void;
}

export default function AlertSetup({ product, onUpdate }: AlertSetupProps) {
  const [target, setTarget] = useState(product.targetPrice ?? '');

  const handleSave = () => {
    const value = typeof target === 'string' ? Number.parseFloat(target) : target;
    if (Number.isNaN(value)) return;
    onUpdate({ ...product, targetPrice: value });
  };

  return (
    <div className="card-glow rounded-2xl p-4">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Target Price</p>
      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
        <input
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm"
          value={target}
          onChange={(event) => setTarget(event.target.value)}
          placeholder="Set a target price"
        />
        <button
          className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950"
          type="button"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
      {product.targetPrice && (
        <p className="mt-3 text-xs text-slate-400">
          Alert when price drops below {product.currency} {product.targetPrice.toFixed(2)}.
        </p>
      )}
    </div>
  );
}
