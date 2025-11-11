import * as React from 'react';
import cx from 'clsx';
import { ICartItem } from '#types';

import classes from './Body.module.css';
import { rem, Stack } from '@mantine/core';
import CartItem from './CartItem';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  items: ICartItem[];
}>;

const Body: React.FC<Props> = ({ items, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap={0}
      px={{ base: 'md', sm: 'md', md: 'md', lg: rem(48) }}
    >
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
        />
      ))}
    </Stack>
  );
};

export default Body;
