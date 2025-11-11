import * as React from 'react';
import cx from 'clsx';
import { IProductHit } from '#providers/SearchProvider';

import classes from './Main.module.css';
import { Button, Center, Stack } from '@mantine/core';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  hits: IProductHit[];
}>;

const Main: React.FC<Props> = ({ className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      component="main"
    >
      <Center>
        <Button
          component={Link}
          size="md"
          radius="xl"
          href="/c"
        >
          Перейти в каталог
        </Button>
      </Center>
    </Stack>
  );
};

export default Main;
