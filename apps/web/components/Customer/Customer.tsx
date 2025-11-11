'use client';

import * as React from 'react';
import cx from 'clsx';
import { useAuth } from '#providers/AuthProvider/index.ts';

import classes from './Customer.module.css';
import { Box, Button } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Customer: React.FC<Props> = ({ className }) => {
  const { signOut } = useAuth();

  return (
    <Box className={cx(classes.root, className)}>
      Customer
      <Button onClick={signOut!}>Выйти</Button>
    </Box>
  );
};

export default Customer;
