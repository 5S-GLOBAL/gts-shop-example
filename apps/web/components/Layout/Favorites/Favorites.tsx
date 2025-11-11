import * as React from 'react';
import cx from 'clsx';

import classes from './Favorites.module.css';
import { ActionIcon, Tooltip } from '@mantine/core';

import { IconHeart } from '@tabler/icons-react';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Favorites: React.FC<Props> = ({ className }) => {
  return (
    <Tooltip label="Избранное">
      <ActionIcon
        className={cx(classes.root, className)}
        component={Link}
        href="/customer/wishlist"
        variant="transparent"
        size={54}
      >
        <IconHeart
          stroke={1.2}
          size={32}
        />
      </ActionIcon>
    </Tooltip>
  );
};

export default Favorites;
