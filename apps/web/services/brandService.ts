// services/brandService.ts
import { apiFetch } from '#lib/apiClient';
import { IBrandResponse } from '#app/api/brands/[slug]/route';

export const brandService = (cookies?: string) => ({
  show: async (tag: string) => {
    return apiFetch<IBrandResponse>(
      `/api/brands/${tag}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },
});
