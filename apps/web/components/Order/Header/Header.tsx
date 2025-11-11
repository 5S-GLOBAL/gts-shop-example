import * as React from 'react';
import cx from 'clsx';
import { IOrder } from '#types';
import dayjs from '#utils/dayjs';

import classes from './Header.module.css';
import { Text, Group, Stack, rem } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Header: React.FC<Props> = ({ order, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
    >
      <Group
        gap="xs"
        c="dimmed"
      >
        <IconArrowLeft />

        <Text
          component={Link}
          href="/customer/orders"
        >
          Все заказы
        </Text>
      </Group>

      <Stack gap="xs">
        <Group>
          <Text
            inline
            fw={600}
            size={rem(32)}
          >
            {order.number}
          </Text>
        </Group>

        <Text
          c="dimmed"
          inline
        >
          {dayjs(order.created_at).format('DD MMMM YYYY, HH:mm')}
        </Text>
      </Stack>
    </Stack>
  );
};

export default Header;
