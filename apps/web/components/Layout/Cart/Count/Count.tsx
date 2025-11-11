'use client';

import * as React from 'react';
import cx from 'clsx';
import { useProducts } from '#providers/ProductsProvider/ProductsProvider';

import classes from './Count.module.css';
import { Box } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Count: React.FC<Props> = ({ className }) => {
  const { cart } = useProducts();

  if (cart.totalQty < 1) {
    return null;
  }

  return <Box className={cx(classes.root, className)}>{cart.totalQty}</Box>;
};

export default Count;
