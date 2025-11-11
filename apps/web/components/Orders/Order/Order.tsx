import * as React from 'react';
import cx from 'clsx';

import classes from './Order.module.css';
import { Box, Button, Group, Paper, Stack, Text } from '@mantine/core';
import { IconMapPin, IconUser } from '@tabler/icons-react';
import Link from 'next/link';

import { IOrder } from '#types';

import Total from './Total';
import Products from './Products';
import StatusHistory from './StatusHistory';
import Header from './Header';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const Order: React.FC<Props> = ({ order, className }) => {
  const { recipient } = order;

  const fullName = [recipient.last_name, recipient.first_name].join(' ');

  return (
    <Paper
      className={cx(classes.wrapper, className)}
      withBorder
      shadow="sm"
      px="lg"
      py="xl"
    >
      <Box className={classes.root}>
        <Stack>
          <Header order={order} />

          <Group
            wrap="nowrap"
            gap="md"
            align="start"
          >
            <IconUser stroke={1} />

            <Text
              w="75%"
              lh={1.2}
            >
              {fullName}
            </Text>
          </Group>

          <Group
            wrap="nowrap"
            gap="md"
            align="start"
          >
            <IconMapPin stroke={1} />

            <Text w="75%">{order.delivery_address.location}</Text>
          </Group>

          <Products order={order} />

          <StatusHistory order={order} />
        </Stack>

        <Total order={order}>
          <Button
            component={Link}
            href={`/customer/orders/${order.id}`}
            tt="uppercase"
            size="lg"
            fz="sm"
            fw={400}
            radius={0}
          >
            подробнее
          </Button>
        </Total>
      </Box>
    </Paper>
  );
};

export default Order;
