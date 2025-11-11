import * as React from 'react';
import cx from 'clsx';
import { IShippment } from '#types';

import classes from './Shipment.module.css';
import { Text, Stack } from '@mantine/core';

import Products from './Products';
import StatusHistory from './StatusHistory';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  shippment: IShippment;
}>;

const Shipment: React.FC<Props> = ({ shippment, className }) => {
  const { number, carrier, items } = shippment;

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
    >
      <Stack gap="lg">
        <Stack gap="xs">
          <Text
            size="xl"
            fw={500}
            inline
          >
            Посылка #{number}
          </Text>

          <Text
            tt="uppercase"
            size="sm"
            c="dimmed"
            inline
          >
            Трекномер: {carrier ? carrier.tracking_number : <>&mdash;</>}
          </Text>
        </Stack>

        <StatusHistory shipment={shippment} />
      </Stack>

      <Products items={items} />
    </Stack>
  );
};

export default Shipment;
