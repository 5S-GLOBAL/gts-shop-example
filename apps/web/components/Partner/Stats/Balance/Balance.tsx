import * as React from 'react';
import cx from 'clsx';
import { IBalance } from '#hooks/usePartners/usePartners';
import { priceFormat } from '#utils/priceFormat';

import classes from './Balance.module.css';
import { Text, Group, Stack, Box, Divider, rem } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  value: IBalance;
}>;

const Balance: React.FC<Props> = ({ value, className }) => {
  const { balance, rewards, payout } = value;

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
    >
      <Stack>
        <Group justify="space-between">
          <Stack gap={4}>
            <Text inline>Всего начислено</Text>

            <Text
              inline
              c="dimmed"
              size="sm"
            >
              Сумма вознаграждений, которую вы заработали за весь период
            </Text>
          </Stack>

          <Box className={classes.divider} />

          <Text
            fw={600}
            size="xl"
          >
            {priceFormat(rewards)}
          </Text>
        </Group>

        <Group justify="space-between">
          <Stack gap={4}>
            <Text inline>Всего выплачено</Text>

            <Text
              c="dimmed"
              size="sm"
            >
              Сумма вознаграждений, которую мы вам выплатили
            </Text>
          </Stack>

          <Box className={classes.divider} />
          <Text
            fw={600}
            size="xl"
          >
            {priceFormat(payout)}
          </Text>
        </Group>
      </Stack>

      <Divider />

      <Group
        justify="space-between"
        wrap="nowrap"
      >
        <Stack gap={4}>
          <Text inline>Текущий баланс</Text>

          <Text
            c="dimmed"
            size="sm"
          >
            Сумма вознаграждений, которая будет оплачена в следующий отчетный период
          </Text>
        </Stack>

        <Box className={classes.divider} />
        <Text
          fw={600}
          size={rem(32)}
        >
          {priceFormat(balance)}
        </Text>
      </Group>
    </Stack>
  );
};

export default Balance;
