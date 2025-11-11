import * as React from 'react';
import cx from 'clsx';

import classes from './Total.module.css';
import { Box, Group, Stack, Text } from '@mantine/core';

import { priceFormat } from '#utils/priceFormat';
import { IOrder } from '#types';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Total: React.FC<Props> = ({ order, className, children }) => {
  const { price } = order;

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="lg"
    >
      <Stack gap="xs">
        <Group
          justify="space-between"
          gap="xs"
        >
          <Text>Стоимость товаров</Text>
          <Box className={classes.divider} />
          <Text fw={600}>{priceFormat(price)}</Text>
        </Group>

        <Group
          justify="space-between"
          gap="xs"
        >
          <Text>Доставка</Text>
          <Box className={classes.divider} />
          <Text fw={600}>бесплатно</Text>
        </Group>
      </Stack>

      <Group
        justify="flex-end"
        align="flex-end"
      >
        <Text
          fw={600}
          mb={4}
          size="sm"
        >
          ИТОГО
        </Text>

        <Text
          size="xl"
          fw={600}
        >
          {priceFormat(price)}
        </Text>
      </Group>

      {children}
    </Stack>
  );
};

export default Total;
