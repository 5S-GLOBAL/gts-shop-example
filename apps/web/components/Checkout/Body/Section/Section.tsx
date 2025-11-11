import * as React from 'react';
import cx from 'clsx';

import classes from './Section.module.css';
import { Box, BoxComponentProps } from '@mantine/core';

type Props = React.PropsWithChildren<
  {
    className?: string | undefined;
  } & BoxComponentProps
>;

const Section: React.FC<Props> = ({ className, children, ...rest }) => {
  return (
    <Box
      className={cx(classes.root, className)}
      {...rest}
    >
      {children}
    </Box>
  );
};

export default Section;
