import * as React from 'react';
import cx from 'clsx';
import dayjs from '#utils/dayjs';
import { IOrder } from '#types';

import classes from './Header.module.css';
import { Text, Group, Stack } from '@mantine/core';
import StatusBadge from '../StatusBadge';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Header: React.FC<Props> = ({ order, className }) => {
  return (
    <Stack
      className={cx(classes.wrapper, className)}
      gap="xs"
    >
      <Group>
        <Text
          inline
          fw={600}
        >
          {order.number}
        </Text>

        <StatusBadge payment={order.payment} />
      </Group>

      <Text
        c="dimmed"
        inline
      >
        {dayjs(order.created_at).format('DD MMMM YYYY, HH:mm')}
      </Text>
    </Stack>
  );
};

export default Header;
