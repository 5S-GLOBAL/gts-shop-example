'use client';

import * as React from 'react';
import { IOrder } from '#types';
import { ordersService } from '#services/orderService.ts';

export interface IOrderContext {
  order: IOrder;
  paymentCreate: () => Promise<IOrder>;
  paymentStatus: () => Promise<IOrder>;
}

const OrderContext = React.createContext<IOrderContext | null>(null);

export type Props = {
  children: React.ReactNode;
  order: IOrder;
};

export function OrderProvider({ order: initialOrder, children }: Props) {
  const [order, setOrder] = React.useState<IOrder>(initialOrder);

  const paymentCreate = async () => {
    const { data } = await ordersService().paymentCreate(order.id);
    setOrder(data);

    return data;
  };

  const paymentStatus = async () => {
    const { data } = await ordersService().paymentStatus(order.id);
    setOrder(data);

    return data;
  };

  return (
    <OrderContext.Provider value={{ order, paymentCreate, paymentStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = React.useContext(OrderContext);

  if (!context) {
    throw new Error('useOrder must be used within a OrderProvider');
  }

  return context;
}
