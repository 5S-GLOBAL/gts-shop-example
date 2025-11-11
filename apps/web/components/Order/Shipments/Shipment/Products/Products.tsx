import * as React from 'react';
import cx from 'clsx';

import classes from './Products.module.css';
import { Group } from '@mantine/core';

import { IOrderItem } from '#types';
import Item from './Item';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  items: IOrderItem[];
}>;

const Products: React.FC<Props> = ({ items, className }) => {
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
