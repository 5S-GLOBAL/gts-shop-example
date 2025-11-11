import * as React from 'react';
import cx from 'clsx';
import { priceFormat } from '#utils/priceFormat';
import { IBalance } from '#hooks/usePartners';

import classes from './Balance.module.css';
import { ActionIcon, Box, Divider, Group, Paper, Stack, Text, Tooltip } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  value: IBalance;
}>;

const Balance: React.FC<Props> = ({ value, className }) => {
  const { balance, rewards, payout } = value;

  return (
    <Paper
      className={cx(classes.root, className)}
      withBorder
      px="sm"
      py="lg"
      shadow="xs"
    >
      <Stack gap="lg">
        <Text size="xl">Текущий баланс</Text>

        <Stack>
          <Group justify="space-between">
            <Group gap={4}>
              <Text
                size="sm"
                c="dimmed"
              >
                Начислено
              </Text>

              <Tooltip
                label="Сумма вознаграждений начисленная за весь период работы по партнерской программе"
                withArrow
                multiline
                w={240}
              >
                <ActionIcon
                  variant="transparent"
                  size="xs"
                >
                  <IconInfoCircle />
                </ActionIcon>
              </Tooltip>
            </Group>

            <Box className={classes.divider} />

            <Text fw={600}>{priceFormat(rewards)}</Text>
          </Group>

          <Group justify="space-between">
            <Group gap={4}>
              <Text
                size="sm"
                c="dimmed"
              >
                Выплачено
              </Text>

              <Tooltip
                label="Сумма выплат на ваш расчетный счет за весь период работы по партнерской программе"
                withArrow
                multiline
                w={240}
              >
                <ActionIcon
                  variant="transparent"
                  size="xs"
                >
                  <IconInfoCircle />
                </ActionIcon>
              </Tooltip>
            </Group>

            <Box className={classes.divider} />

            <Text fw={600}>{priceFormat(payout)}</Text>
          </Group>
        </Stack>

        <Divider />

        <Group
          justify="space-between"
          wrap="nowrap"
        >
          <Group gap={4}>
            <Text>Баланс</Text>

            <Tooltip
              label="Сумма которая будет выплачена в следующий отчетный период"
              withArrow
              multiline
              w={240}
            >
              <ActionIcon
                variant="transparent"
                size="xs"
              >
                <IconInfoCircle />
              </ActionIcon>
            </Tooltip>
          </Group>

          <Box className={classes.divider} />

          <Text
            fw={600}
            size="xl"
          >
            {priceFormat(balance)}
          </Text>
        </Group>
      </Stack>
    </Paper>
  );
};

export default Balance;
