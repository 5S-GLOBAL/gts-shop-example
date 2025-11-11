import * as React from 'react';
import cx from 'clsx';

import classes from './Price.module.css';
import { Group, Text } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  price: {
    amount: number;
    currency: string;
  };
  price_street: {
    amount: number;
    currency: string;
  };
}>;

function Price({ price, price_street, className }: Props) {
  const formatter = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: price.currency,
    maximumFractionDigits: 0,
  });

  const priceStr = formatter.format(price.amount);
  const priceStreetStr = formatter.format(price_street.amount);

  const isDiscount = price.amount > price_street.amount;

  return (
    <Group
      className={cx(classes.root, className)}
      justify="flex-start"
    >
      {isDiscount && (
        <Text
          size="sm"
          c="dimmed"
          td="line-through"
        >
          {priceStreetStr}
        </Text>
      )}

      <Text
        fw={800}
        size="lg"
        c={isDiscount ? 'red' : 'black'}
      >
        {priceStr}
      </Text>
    </Group>
  );
}

export default Price;
