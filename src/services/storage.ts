import { TrackedProduct } from '../types';

const STORAGE_KEY = 'pricewatch.products';

export function getProducts(): TrackedProduct[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as TrackedProduct[];
  } catch {
    return [];
  }
}

export function saveProducts(products: TrackedProduct[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function addProduct(product: TrackedProduct) {
  const current = getProducts();
  saveProducts([product, ...current]);
}

export function updateProduct(updated: TrackedProduct) {
  const current = getProducts();
  const next = current.map((item) => (item.id === updated.id ? updated : item));
  saveProducts(next);
}
