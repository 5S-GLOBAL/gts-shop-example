'use client';

import * as React from 'react';
import cx from 'clsx';
import { IProduct } from '#types';

import classes from './Price.module.css';
import { Text, Stack, rem, Group, ThemeIcon } from '@mantine/core';

import { useProducts } from '#providers/ProductsProvider/ProductsProvider';
import { priceFormat } from '#utils/priceFormat';
import { IconCashBanknoteOff, IconRosetteDiscountCheck } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
}>;

const Price: React.FC<Props> = ({ product, className }) => {
  const { calcPrice } = useProducts();

  const { price } = calcPrice({
    price: product.variants[0]!.price,
    price_street: product.variants[0]!.price_street,
    exchange_to: 'RUB',
  });

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="lg"
    >
      <Text
        size={rem(42)}
        fw={500}
      >
        {priceFormat(price)}
      </Text>

      <Stack gap="sm">
        <Group gap="xs">
          <ThemeIcon
            color="gray"
            size={42}
            variant="light"
            radius="xl"
          >
            <IconCashBanknoteOff size={24} />
          </ThemeIcon>

          <Text
            size="sm"
            w="80%"
          >
            Стоимость с учетом доставки, без дополнительных платежей
          </Text>
        </Group>

        <Group gap="xs">
          <ThemeIcon
            color="gray"
            size={42}
            variant="light"
            radius="xl"
          >
            <IconRosetteDiscountCheck size={24} />
          </ThemeIcon>

          <Text
            size="sm"
            w="80%"
          >
            Гарантия качества продукции
          </Text>
        </Group>
      </Stack>
    </Stack>
  );
};

export default Price;
