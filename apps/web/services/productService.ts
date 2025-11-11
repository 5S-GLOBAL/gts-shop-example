// services/productsService.ts
import { apiFetch } from '#lib/apiClient';
import { IPricesPolicyResponse } from '#app/api/products/prices_policy/route';
import { IProductResponse } from '#app/api/products/[slug]/route';
import { IProductHitsResponse } from '#app/api/products/hits/route.ts';

export const productService = (cookies?: string) => ({
  pricesPolicy: async () => {
    return apiFetch<IPricesPolicyResponse>(
      '/api/products/prices_policy',
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  show: async (productId: string) => {
    return apiFetch<IProductResponse>(
      `/api/products/${productId}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  hits: async () => {
    return apiFetch<IProductHitsResponse>(
      `/api/products/hits`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },
});
