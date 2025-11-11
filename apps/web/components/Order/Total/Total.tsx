'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Total.module.css';
import { Badge, Box, Group, rem, Stack, Text, Title } from '@mantine/core';

import { priceFormat } from '#utils/priceFormat';
import { IOrder } from '#types';
import { useOrder } from '#providers/OrderProvider';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Total: React.FC<Props> = ({ className, children }) => {
  const {
    order: { price, payment },
  } = useOrder();

  return (
    <Stack
      className={cx(classes.root, className, {
        [classes.wait!]: payment?.status === 'created',
        [classes.created!]: !payment,
      })}
      gap="lg"
    >
      <Group>
        <Title order={3}>Сумма заказа</Title>

        {payment?.status === 'succeeded' && <Badge>Оплачено</Badge>}
      </Group>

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
          inline
          mb={2}
        >
          ИТОГО
        </Text>

        <Text
          size={rem(28)}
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
