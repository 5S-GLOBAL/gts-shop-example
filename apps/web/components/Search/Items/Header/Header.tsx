import * as React from 'react';
import cx from 'clsx';

import classes from './Header.module.css';
import { Box, Group, Stack } from '@mantine/core';

import { IContextProps } from '../Items';
import SortBy from './SortBy';
import Brand from './Brand';
import Clear from './Clear';
import Search from './Search';
import Categories from './Categories';

const Header: React.FC<IContextProps> = ({ context }) => {
  return (
    <Stack
      className={cx(classes.root)}
      gap="xs"
    >
      <Group
        wrap="nowrap"
        gap="xs"
      >
        <Box hiddenFrom="sm">
          <Categories handleScrollTop={context.handleScrollTop} />
        </Box>

        <Search />
      </Group>

      <Group
        className={classes.filters}
        gap="xs"
      >
        <SortBy />
        <Brand />
        <Clear />
      </Group>
    </Stack>
  );
};

export default Header;
