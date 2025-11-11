// services/categoryService.ts
import { apiFetch } from '#lib/apiClient';
import { ICategoryResponse } from '#app/api/categories/[slug]/route.ts';

export const categoryService = (cookies?: string) => ({
  show: async (tag: string) => {
    return apiFetch<ICategoryResponse>(
      `/api/categories/${tag}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },
});
