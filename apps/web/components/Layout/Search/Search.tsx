import * as React from 'react';
import cx from 'clsx';

import classes from './Search.module.css';
import { ActionIcon } from '@mantine/core';
import Link from 'next/link';
import { IconSearch } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Search: React.FC<Props> = ({ className }) => {
  return (
    <ActionIcon
      className={cx(classes.root, className)}
      component={Link}
      href="/c"
      variant="transparent"
      size={54}
      hiddenFrom="sm"
    >
      <IconSearch
        stroke={1.2}
        size={32}
      />
    </ActionIcon>
  );
};

export default Search;
