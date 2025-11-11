import { IPrice } from './global';

export type IProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  seasons: string[];
  gender: 'female' | 'male' | 'unisex';
  brand: {
    tag: string;
    name: string;
  };
  categories: {
    parent_tag: string | null;
    tag: string;
    name: string;
  }[];
  images: {
    url: string;
  }[];
  price_history: {
    trend: 'negative' | 'positive' | 'neutral';
    values: number[];
  };
  properties: {
    name: string;
    description: string;
  }[];
  variants: {
    provider_id: string;
    barcode: string | null;
    quantity: number;
    size: {
      value: string;
      unit: string;
    } | null;
    color: {
      value: string;
      unit: string;
    } | null;
    in_stock: boolean;
    price: IPrice;
    price_street: IPrice;
    discount: IPrice;
    discount_in_percent: number;
  }[];
};

export interface ICartItem {
  id: string;
  quantity: number;
  variant_id: string;
  product: IProduct;
  price: IPrice;
}

export interface ICart {
  totalPrice: IPrice;
  totalQty: number;
  items: Record<string, ICartItem>;
}
