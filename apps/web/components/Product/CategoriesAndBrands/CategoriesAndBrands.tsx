import * as React from 'react';
import cx from 'clsx';

import classes from './CategoriesAndBrands.module.css';
import { Box } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const CategoriesAndBrands: React.FC<Props> = ({ className }) => {
  return <Box className={cx(classes.root, className)}>CategoriesAndBrands</Box>;
};

export default CategoriesAndBrands;
