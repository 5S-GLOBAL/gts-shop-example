'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Cart.module.css';
import { ActionIcon, Tooltip } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconShoppingBag } from '@tabler/icons-react';

import Count from './Count';
import CartDrawer from '../../Cart';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Cart: React.FC<Props> = ({ className }) => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Tooltip label="Корзина">
        <ActionIcon
          className={cx(classes.root, className)}
          variant="transparent"
          size={54}
          onClick={open}
        >
          <IconShoppingBag
            stroke={1.2}
            size={32}
          />

          <Count />
        </ActionIcon>
      </Tooltip>

      {opened && (
        <CartDrawer
          opened={opened}
          onClose={close}
        />
      )}
    </>
  );
};

export default Cart;
