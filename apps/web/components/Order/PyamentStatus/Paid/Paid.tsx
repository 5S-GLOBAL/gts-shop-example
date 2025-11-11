import * as React from 'react';
import cx from 'clsx';

import classes from './Paid.module.css';
import { Text, Group } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Paid: React.FC<Props> = ({ className }) => {
  return (
    <Group
      className={cx(classes.root, className)}
      gap="xs"
      justify="center"
    >
      <Text
        c="green"
        fw={600}
      >
        Заказ оплачен
      </Text>
    </Group>
  );
};

export default Paid;
