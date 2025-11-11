import * as React from 'react';
import cx from 'clsx';
import { IOrder } from '#types';

import classes from './Order.module.css';
import { Stack } from '@mantine/core';

import Header from './Header';
import Recipient from './Recipient';
import Total from './Total';
import Shipments from './Shipments';
import PyamentStatus from './PyamentStatus';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Order: React.FC<Props> = ({ order, className }) => {
  return (
    <Stack className={cx(classes.root, className)}>
      <Stack
        className={classes.body}
        gap="xl"
      >
        <Header order={order} />
        <Recipient order={order} />
        <Shipments order={order} />
      </Stack>

      <Stack className={classes.right}>
        <Total order={order}>
          <PyamentStatus />
        </Total>
      </Stack>
    </Stack>
  );
};

export default Order;
