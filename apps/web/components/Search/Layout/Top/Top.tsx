import * as React from 'react';
import cx from 'clsx';

import classes from './Top.module.css';
import { Breadcrumbs, Group, Stack, Title } from '@mantine/core';
import Link from 'next/link';
import Count from './Count';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Top: React.FC<Props> = ({ className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap="sm"
      py="sm"
    >
      <Breadcrumbs className={classes.breadcrumbs}>
        <Link href="/">Главная</Link>
        <Link href="/c">Каталог</Link>
      </Breadcrumbs>

      <Group>
        <Title order={1}>Каталог</Title>

        <Count />
      </Group>
    </Stack>
  );
};

export default Top;
