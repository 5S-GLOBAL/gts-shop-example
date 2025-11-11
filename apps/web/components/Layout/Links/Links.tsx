import * as React from 'react';
import cx from 'clsx';

import classes from './Links.module.css';
import { Group, Text } from '@mantine/core';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Links: React.FC<Props> = ({ className }) => {
  return (
    <Group
      className={cx(classes.root, className)}
      gap="xl"
      visibleFrom="sm"
    >
      <Link href="/c">
        <Text size="md">Каталог</Text>
      </Link>

      <Link href="/b">
        <Text size="md">Бренды</Text>
      </Link>

      <Link href="/c">
        <Text size="md">Новинки</Text>
      </Link>
    </Group>
  );
};

export default Links;
