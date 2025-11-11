import * as React from 'react';
import cx from 'clsx';
import { IProfile } from '#types';

import classes from './Layout.module.css';
import { Box } from '@mantine/core';

import { SearchProvider } from '#providers/SearchProvider';
import Header from './Header';
import Footer from './Footer';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile | null;
}>;

const Layout: React.FC<Props> = ({ profile, className, children }) => {
  return (
    <SearchProvider>
      <Box className={cx(classes.root, className)}>
        <Header profile={profile} />
        {children}
        <Footer />
      </Box>
    </SearchProvider>
  );
};

export default Layout;
