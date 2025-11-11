import * as React from 'react';

import classes from './Footer.module.css';
import { Center, Pagination } from '@mantine/core';
import { IContextProps } from '../Items';
import { usePagination } from 'react-instantsearch';

const Footer: React.FC<IContextProps> = ({ context }) => {
  const { nbPages, refine, currentRefinement } = usePagination();

  const defaultValue = currentRefinement > 0 ? currentRefinement : 1;

  const handleChange = (value: number) => {
    refine(value);

    if (value === 1) {
      context.handleScrollTop();
    }
  };

  return (
    <Center className={classes.root}>
      <Pagination
        total={nbPages}
        radius={0}
        value={defaultValue}
        onChange={handleChange}
      />
    </Center>
  );
};

export default Footer;
