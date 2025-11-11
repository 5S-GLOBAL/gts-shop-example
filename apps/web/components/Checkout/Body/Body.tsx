import * as React from 'react';
import cx from 'clsx';
import { ICart } from '#types';

import classes from './Body.module.css';
import { rem, Stack } from '@mantine/core';

import Address from './Address';
import Recipient from './Recipient';
import Payment from './Payment';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  cart: ICart;
}>;

const Body: React.FC<Props> = ({ cart, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap={rem(96)}
    >
      <Address cart={cart} />
      <Recipient />
      <Payment />
    </Stack>
  );
};

export default Body;
