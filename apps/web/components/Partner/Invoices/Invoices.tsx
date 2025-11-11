import * as React from 'react';
import cx from 'clsx';

import { priceFormat } from '#utils/priceFormat';
import dayjs from '#utils/dayjs';

import classes from './Invoices.module.css';
import { Badge, Group, Stack, Table, Text } from '@mantine/core';

import { usePartners } from '#hooks/usePartners';
import Status from './Status';
import Empty from './Empty';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Invoices: React.FC<Props> = ({ className }) => {
  const { rewards, fetchRewards } = usePartners();

  React.useEffect(() => {
    fetchRewards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (rewards.length === 0) {
    return <Empty />;
  }

  return (
    <Stack className={cx(classes.root, className)}>
      <Table
        verticalSpacing="md"
        highlightOnHover
        stickyHeader
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Заказ</Table.Th>
            <Table.Th>Статус</Table.Th>
            <Table.Th visibleFrom="sm">Стоимость</Table.Th>
            <Table.Th>Доход</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {rewards.map((reward) => (
            <Table.Tr key={reward.id}>
              <Table.Td>
                <Stack gap={0}>
                  <Text
                    fw={500}
                    size="sm"
                  >
                    {reward.metadata.order_number}
                  </Text>

                  <Text
                    size="sm"
                    c="dimmed"
                  >
                    {dayjs(reward.created_at).format('DD MMMM, HH:mm')}
                  </Text>
                </Stack>
              </Table.Td>

              <Table.Td>
                <Status status={reward.status} />
              </Table.Td>

              <Table.Td visibleFrom="sm">{priceFormat(reward.metadata.order_price)}</Table.Td>

              <Table.Td>
                <Stack gap={2}>
                  <Text
                    inline
                    hiddenFrom="sm"
                  >
                    {priceFormat(reward.metadata.order_price)}
                  </Text>

                  <Group gap="xs">
                    <Text
                      c="green"
                      fw={600}
                      size="sm"
                    >
                      +{priceFormat(reward.metadata.fee_price)}
                    </Text>

                    <Badge size="sm">{reward.metadata.fee}%</Badge>
                  </Group>
                </Stack>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Stack>
  );
};

export default Invoices;
