import * as React from 'react';
import cx from 'clsx';

import classes from './Shipments.module.css';
import { rem, Stack } from '@mantine/core';
import Shipment from './Shipment/Shipment';

import { IOrder } from '#types';
import { asShipments } from '#utils/orders';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Shipments: React.FC<Props> = ({ order, className }) => {
  const shippments = asShipments(order);

  return (
    <Stack
      className={cx(classes.root, className)}
      gap={rem(42)}
    >
      {shippments.map((shippment) => (
        <Shipment
          key={shippment.number}
          shippment={shippment}
        />
      ))}
    </Stack>
  );
};

export default Shipments;
