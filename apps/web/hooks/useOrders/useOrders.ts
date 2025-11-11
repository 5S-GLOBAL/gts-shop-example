import * as React from 'react';
import { IOrder } from '#types';
import { IOrderQuery } from '#app/api/orders/route.ts';
import { ordersService } from '#services/orderService';

export function useOrders() {
  const [isLoading, setIsLoading] = React.useState<boolean>();
  const [items, setItems] = React.useState<IOrder[]>([]);

  const doFetch = async () => {
    setIsLoading(true);

    try {
      const { data } = await ordersService().list();
      setItems(data);
    } finally {
      setIsLoading(false);
    }
  };

  const show = async (id: string) => {
    setIsLoading(true);

    try {
      const { data } = await ordersService().show(id);
      setItems((curr) => [data, ...curr]);

      return data;
    } finally {
      setIsLoading(false);
    }
  };

  const create = async (values: IOrderQuery) => {
    setIsLoading(true);

    try {
      const { data } = await ordersService().create(values);
      setItems((curr) => [data, ...curr]);

      return data;
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, create, show, doFetch, items };
}
