import * as React from 'react';
import cx from 'clsx';

import classes from './Total.module.css';
import { Box, Group, rem, Stack, Text, Title } from '@mantine/core';

import { ICart } from '#types/products.ts';
import { priceFormat } from '#utils/priceFormat';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  cart: ICart;
}>;

const Total: React.FC<Props> = ({ cart, className, children }) => {
  const { totalPrice } = cart;

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
    >
      <Title order={3}>Сумма заказа</Title>

      <Stack gap="xs">
        <Group
          justify="space-between"
          gap="xs"
        >
          <Text>Стоимость товаров</Text>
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

      <Group
        justify="flex-end"
        align="flex-end"
      >
        <Text
          fw={600}
          inline
          mb={2}
        >
          ИТОГО
        </Text>

        <Text
          size={rem(28)}
          fw={600}
        >
          {priceFormat(totalPrice)}
        </Text>
      </Group>

      {children}
    </Stack>
  );
};

export default Total;
