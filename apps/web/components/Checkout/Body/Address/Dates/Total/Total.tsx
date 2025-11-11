import * as React from 'react';
import cx from 'clsx';

import classes from './Total.module.css';
import { Box, Group, Stack, Text } from '@mantine/core';

import { ICart } from '#types/products.ts';
import { priceFormat } from '#utils/priceFormat';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  cart: ICart;
}>;

const Total: React.FC<Props> = ({ cart, className }) => {
  const { totalPrice } = cart;

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xs"
    >
      <Group
        justify="space-between"
        gap="xs"
      >
        <Text>Стоимость посылки</Text>
        <Box className={classes.divider} />
        <Text fw={600}>{priceFormat(totalPrice)}</Text>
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
  );
};

export default Total;
