import * as React from 'react';
import cx from 'clsx';

import classes from './Create.module.css';
import { Stack, Button } from '@mantine/core';
import { useOrder } from '#providers/OrderProvider';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Create: React.FC<Props> = ({ className }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const { order, paymentCreate } = useOrder();

  React.useEffect(() => {
    const doPayment = async () => {
      const order = await paymentCreate();
      setIsLoading(false);

      if (order.payment) {
        window.open(order.payment?.confirmation_url, '_blank');
      }
    };

    doPayment();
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
        loading={isLoading}
      >
        Перейти к оплате
      </Button>
    </Stack>
  );
};

export default Create;
