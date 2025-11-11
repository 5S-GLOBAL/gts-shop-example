// services/productsService.ts
import { apiFetch } from '#lib/apiClient';
import { IAddress } from '#types';
import { IAddressesResponse, IAddressResponse } from '#app/api/addresses/route';

export const addressService = (cookies?: string) => ({
  create: async (query: Omit<IAddress, 'id'>) => {
    return apiFetch<IAddressResponse>(
      '/api/addresses/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  list: async () => {
    return apiFetch<IAddressesResponse>(
      `/api/addresses`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },
});
