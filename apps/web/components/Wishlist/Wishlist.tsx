import * as React from 'react';
import cx from 'clsx';

import classes from './Wishlist.module.css';
import { Box } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Wishlist: React.FC<Props> = ({ className }) => {
  return <Box className={cx(classes.root, className)}>Wishlist</Box>;
};

export default Wishlist;
