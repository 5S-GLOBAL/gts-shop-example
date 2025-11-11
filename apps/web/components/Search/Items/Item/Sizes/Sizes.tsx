import * as React from 'react';
import cx from 'clsx';

import classes from './Sizes.module.css';
import { Group, Box } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  values: { value: string; unit: string }[];
}>;

const unitValue = (value: string) => {
  switch (value) {
    case 'ml':
      return 'мл';

    case 'oz':
      return 'унции';

    default:
      return '';
  }
};

function Sizes({ values, className }: Props) {
  return (
    <Group
      className={cx(classes.root, className)}
      gap={4}
      wrap="nowrap"
    >
      {values.slice(0, 5).map(({ value, unit }) => (
        <Box
          key={value}
          className={classes.badge}
        >
          {value} {unitValue(unit)}
        </Box>
      ))}
    </Group>
  );
}

export default Sizes;
