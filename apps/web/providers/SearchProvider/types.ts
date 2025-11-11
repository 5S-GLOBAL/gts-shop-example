import { Hit as AlgoliaHit } from 'instantsearch.js';

export type IProductHit = AlgoliaHit<{
  id: string;
  slug: string;
  name: string;
  brand: {
    tag: string;
    name: string;
  };
  sizes: {
    value: string;
    unit: string;
  }[];
  colors: {
    value: string;
    unit: string;
  }[];
  categories: string[];
  description: string;
  images: string[];
  price: {
    amount: number;
    currency: string;
  };
  price_street: {
    amount: number;
    currency: string;
  };
  price_history: {
    trend: 'positive' | 'negative' | 'neutral';
  };
  is_stock: boolean;
}>;
