import * as React from 'react';
import cx from 'clsx';

import classes from './Total.module.css';
import { Box, Group, rem, Stack, Text } from '@mantine/core';

import { ICart } from '#types';
import { priceFormat } from '#utils/priceFormat/priceFormat';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  cart: ICart;
}>;

const Total: React.FC<Props> = ({ cart, className, children }) => {
  const { totalPrice } = cart;

  return (
    <Stack
      className={cx(classes.root, className)}
      py={{ base: 'sm', sm: 'sm', md: 'sm', lg: 'xl' }}
      px={{ base: 'md', sm: 'md', md: 'md', lg: rem(48) }}
    >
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
          <Text fw={600}>{priceFormat({ amount: 0, currency: 'RUB' })}</Text>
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
