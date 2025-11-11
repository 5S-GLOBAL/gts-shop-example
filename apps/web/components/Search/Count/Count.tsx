'use client';

import * as React from 'react';
import cx from 'clsx';
import { useSearch } from '#providers/SearchProvider';

import classes from './Count.module.css';
import { Text } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Count: React.FC<Props> = ({ className }) => {
  const { total } = useSearch();
  const count = new Intl.NumberFormat('ru-RU').format(total);

  return (
    <Text
      className={cx(classes.root, className)}
      c="dimmed"
      mt="sm"
    >
      {count} товаров
    </Text>
  );
};

export default Count;
