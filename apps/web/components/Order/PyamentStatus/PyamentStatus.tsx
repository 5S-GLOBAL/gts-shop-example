'use client';

import * as React from 'react';

import { useOrder } from '#providers/OrderProvider';
import Create from './Create';
import Wait from './Wait';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const PyamentStatus: React.FC<Props> = () => {
  const { order } = useOrder();

  if (!order.payment) {
    return <Create />;
  }

  if (order.payment?.status === 'created') {
    return <Wait />;
  }

  if (order.payment?.status === 'pending') {
    return <Wait />;
  }

  return null;
};

export default PyamentStatus;
