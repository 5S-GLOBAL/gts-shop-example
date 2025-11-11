'use client';

import * as React from 'react';
import cx from 'clsx';

import 'dayjs/locale/ru';
import { DatesProvider } from '@mantine/dates';

import classes from './Layout.module.css';
import { Box, Container } from '@mantine/core';
import Menu from './Menu';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Layout: React.FC<Props> = ({ className, children }) => {
  return (
    <DatesProvider settings={{ locale: 'ru' }}>
      <Container
        className={cx(classes.root, className)}
        size="xl"
      >
        <Menu className={classes.left} />

        <Box className={classes.body}>{children}</Box>
      </Container>
    </DatesProvider>
  );
};

export default Layout;
