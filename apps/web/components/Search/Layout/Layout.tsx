import * as React from 'react';
import cx from 'clsx';

import classes from './Layout.module.css';
import { Box, Container } from '@mantine/core';

import Top from './Top';
import Left from './Left';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Layout: React.FC<Props> = ({ className, children }) => {
  return (
    <Container
      className={cx(classes.root, className)}
      size="xl"
    >
      <Top className={classes.top} />

      <Box className={classes.bottom}>
        <Box
          className={classes.left}
          visibleFrom="sm"
        >
          <Left />
        </Box>

        <Box className={classes.body}>{children}</Box>
      </Box>
    </Container>
  );
};

export default Layout;
