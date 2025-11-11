import * as React from 'react';
import cx from 'clsx';

import classes from './Recipient.module.css';
import { Text, Group, Stack } from '@mantine/core';
import { IconMapPin, IconUser } from '@tabler/icons-react';

import { IOrder } from '#types';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Recipient: React.FC<Props> = ({ order, className }) => {
  const { recipient } = order;

  const fullName = [recipient.last_name, recipient.first_name].join(' ');

  return (
    <Stack className={cx(classes.root, className)}>
      <Group
        wrap="nowrap"
        gap="md"
        align="start"
      >
        <IconUser
          stroke={1.2}
          style={{ flexShrink: 0 }}
        />

        <Text size="sm">{fullName}</Text>
      </Group>

      <Group
        wrap="nowrap"
        gap="md"
        align="start"
      >
        <IconMapPin
          stroke={1.2}
          style={{ flexShrink: 0 }}
        />

        <Text size="sm">{order.delivery_address.location}</Text>
      </Group>
    </Stack>
  );
};

export default Recipient;
