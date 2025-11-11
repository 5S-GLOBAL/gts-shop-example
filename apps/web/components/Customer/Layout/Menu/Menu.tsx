'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Menu.module.css';
import { Box } from '@mantine/core';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Menu: React.FC<Props> = ({ className }) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname.endsWith(href) || (pathname.includes(href) && pathname !== '/');
  };

  return (
    <Box className={cx(classes.root, className)}>
      <Link
        className={cx(classes.item, isActive('/profile') && classes.active)}
        href="/customer/profile"
      >
        Личная информация
      </Link>

      <Link
        className={cx(classes.item, isActive('/orders') && classes.active)}
        href="/customer/orders"
      >
        Мои покупки
      </Link>

      <Link
        className={cx(classes.item, isActive('/wishlist') && classes.active)}
        href="/customer/wishlist"
      >
        Избранное
      </Link>

      <Link
        className={cx(classes.item, isActive('/partner') && classes.active)}
        href="/customer/partner"
      >
        Партнерская программа
      </Link>
    </Box>
  );
};

export default Menu;
