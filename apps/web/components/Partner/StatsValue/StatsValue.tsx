import * as React from 'react';
import cx from 'clsx';

import classes from './StatsValue.module.css';
import { Box } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  label: React.ReactNode;
  value: React.ReactNode;
  onClick?: () => void;
}>;

const StatsValue: React.FC<Props> = ({ label, value, className, children, ...rest }) => {
  return (
    <Box
      className={cx(classes.root, className)}
      {...rest}
    >
      <Box className={classes.icon}>{children}</Box>
      <Box className={classes.label}>{label}</Box>
      <Box className={classes.value}>{value}</Box>
    </Box>
  );
};

export default StatsValue;
