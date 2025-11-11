'use server';

import { cookies } from 'next/headers';
import { IOrder } from '#types';
import { ordersService } from '#services/orderService.ts';

export async function getOrder(id: string) {
  const cookieStore = await cookies();
  let order: IOrder | null = null;

  if (cookieStore.has('access_token')) {
    try {
      const { data } = await ordersService(cookieStore.toString()).show(id);
      order = data;
    } catch {
      order = null;
    }
  }

  return order;
}
