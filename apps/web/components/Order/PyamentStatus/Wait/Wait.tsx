import * as React from 'react';
import cx from 'clsx';

import classes from './Wait.module.css';
import { Text, Button, Stack, Group, Loader } from '@mantine/core';
import { useOrder } from '#providers/OrderProvider/OrderProvider.tsx';
import { useInterval } from '@mantine/hooks';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Wait: React.FC<Props> = ({ className }) => {
  const { order, paymentStatus } = useOrder();
  const interval = useInterval(paymentStatus, 15 * 1000);

  React.useEffect(() => {
    interval.start();
    return interval.stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xs"
    >
      <Button
        component="a"
        href={order.payment?.confirmation_url}
        target="_blank"
        tt="uppercase"
        size="lg"
        fz="sm"
        fw={400}
        radius={0}
      >
        Перейти к оплате
      </Button>

      <Group justify="center">
        <Text
          ta="center"
          c="orange"
        >
          Ожидаем завершения платежа
        </Text>

        <Loader
          type="dots"
          size="xs"
          color="orange"
        />
      </Group>
    </Stack>
  );
};

export default Wait;
