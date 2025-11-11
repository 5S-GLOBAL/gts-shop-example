'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Orders.module.css';
import { Stack } from '@mantine/core';

import { useOrders } from '#hooks/useOrders';
import Order from './Order';
import Empty from './Empty';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Orders: React.FC<Props> = ({ className }) => {
  const { items, doFetch } = useOrders();

  React.useEffect(() => {
    doFetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Stack className={cx(classes.root, className)}>
      {items.length === 0 && <Empty />}

      {items.map((order) => (
        <Order
          key={order.id}
          order={order}
        />
      ))}
    </Stack>
  );
};

export default Orders;
