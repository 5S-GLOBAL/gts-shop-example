import { apiFetch } from '#lib/apiClient';
import { IOrderQuery, IOrderResponse, IOrdersResponse } from '#app/api/orders/route.ts';

export const ordersService = (cookies?: string) => ({
  create: async (query: IOrderQuery) => {
    return apiFetch<IOrderResponse>(
      '/api/orders/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  show: async (id: string) => {
    return apiFetch<IOrderResponse>(
      `/api/orders/${id}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  list: async () => {
    return apiFetch<IOrdersResponse>(
      '/api/orders/',
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  paymentCreate: async (id: string) => {
    return apiFetch<IOrderResponse>(
      `/api/orders/${id}/payment`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  paymentStatus: async (id: string) => {
    return apiFetch<IOrderResponse>(
      `/api/orders/${id}/payment`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },
});
