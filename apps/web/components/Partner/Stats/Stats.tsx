import * as React from 'react';
import cx from 'clsx';
import { priceFormat } from '#utils/priceFormat';
import { usePartners } from '#hooks/usePartners';

import classes from './Stats.module.css';
import { useToggle } from '@mantine/hooks';
import { ActionIcon, Box, Group, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconCash, IconInfoSmall, IconPackages, IconUsersGroup } from '@tabler/icons-react';

import StatsValue from '../StatsValue';
import Clients from './Clients';
import Orders from './Orders';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Stats: React.FC<Props> = ({ className }) => {
  const [block, toggle] = useToggle(['clients', 'orders', 'balance']);

  const { balance, usersCount, ordersCount, fetchUsersCount, fetchOrdersCount, fetchBalance } =
    usePartners();

  React.useEffect(() => {
    fetchUsersCount();
    fetchOrdersCount();
    fetchBalance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const actionVariant = (value: string) => {
    return value === block ? undefined : 'light';
  };

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
    >
      <SimpleGrid cols={{ base: 2, xs: 2, md: 3 }}>
        <StatsValue
          label={
            <Group gap="xs">
              <Text>Баланс</Text>
            </Group>
          }
          value={balance?.balance ? priceFormat(balance.balance) : '-'}
        >
          <IconCash
            stroke={1}
            size={42}
          />
        </StatsValue>

        <StatsValue
          onClick={() => toggle('clients')}
          label={
            <Group
              gap="xs"
              wrap="nowrap"
            >
              <Text>Клиенты</Text>

              <ActionIcon
                variant={actionVariant('clients')}
                size={20}
                visibleFrom="sm"
              >
                <IconInfoSmall stroke={1} />
              </ActionIcon>
            </Group>
          }
          value={usersCount ? usersCount.meta.total : '-'}
        >
          <IconUsersGroup
            stroke={1}
            size={42}
          />
        </StatsValue>

        <StatsValue
          onClick={() => toggle('orders')}
          label={
            <Group
              gap="xs"
              wrap="nowrap"
            >
              <Text>Заказы</Text>

              <ActionIcon
                variant={actionVariant('orders')}
                size={20}
                visibleFrom="sm"
              >
                <IconInfoSmall stroke={1} />
              </ActionIcon>
            </Group>
          }
          value={ordersCount ? ordersCount.meta.total : '-'}
        >
          <IconPackages
            stroke={1}
            size={42}
          />
        </StatsValue>
      </SimpleGrid>

      <Box visibleFrom="sm">
        {block === 'clients' && usersCount && <Clients value={usersCount} />}
        {block === 'orders' && ordersCount && <Orders value={ordersCount} />}
      </Box>
    </Stack>
  );
};

export default Stats;
