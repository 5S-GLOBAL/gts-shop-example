import * as React from 'react';
import cx from 'clsx';

import classes from './Layout.module.css';
import { Container } from '@mantine/core';
import { SearchProvider } from '#providers/SearchProvider';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Layout: React.FC<Props> = ({ className, children }) => {
  return (
    <SearchProvider>
      <Container
        className={cx(classes.root, className)}
        size="xl"
      >
        {children}
      </Container>
    </SearchProvider>
  );
};

export default Layout;
