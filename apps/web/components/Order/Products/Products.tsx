import * as React from 'react';
import cx from 'clsx';

import classes from './Products.module.css';
import { Group } from '@mantine/core';

import { IOrder } from '#types';
import Item from './Item';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Products: React.FC<Props> = ({ order, className }) => {
  const { items } = order;

  return (
    <Group
      className={cx(classes.root, className)}
      gap={4}
    >
      {items.map((item) => (
        <Item
          key={item.number}
          item={item}
        />
      ))}
    </Group>
  );
};

export default Products;
