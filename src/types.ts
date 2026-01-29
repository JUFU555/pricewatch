export interface PricePoint {
  date: string;
  price: number;
}

export interface TrackedProduct {
  id: string;
  url: string;
  name: string;
  imageUrl: string;
  currentPrice: number;
  currency: string;
  priceHistory: PricePoint[];
  targetPrice: number | null;
  addedAt: string;
}
