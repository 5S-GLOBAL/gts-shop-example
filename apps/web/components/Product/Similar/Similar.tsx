import * as React from 'react';
import cx from 'clsx';

import classes from './Similar.module.css';
import { Box } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Similar: React.FC<Props> = ({ className }) => {
  return <Box className={cx(classes.root, className)}>Similar</Box>;
};

export default Similar;
