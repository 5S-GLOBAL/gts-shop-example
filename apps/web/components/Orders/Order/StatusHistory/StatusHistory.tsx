'use client';

import * as React from 'react';
import cx from 'clsx';

import { IOrder } from '#types';
import { orderSteps } from '#utils/orders';
import dayjs from '#utils/dayjs';

import classes from './StatusHistory.module.css';
import { Alert, Stack, Stepper } from '@mantine/core';

import {
  IconAlertCircle,
  IconBuildingWarehouse,
  IconChecks,
  IconCubeSend,
  IconShoppingBagCheck,
  IconTruckDelivery,
} from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  order: IOrder;
}>;

const StatusHistory: React.FC<Props> = ({ order, className }) => {
  const [active, steps] = orderSteps(order);

  const description = (value: number) =>
    steps[value] ? dayjs(steps[0]).format('DD MMM YYYY') : null;

  if (active < 0) {
    return (
      <Alert
        title="Заказ отменен"
        color="red"
        icon={<IconAlertCircle />}
      >
        К сожалению, мы вынуждены отменить ваш заказ из-за непредвиденных обстоятельств. Приносим
        извинения за доставленные неудобства и надеемся на ваше понимание.
      </Alert>
    );
  }

  return (
    <Stack className={cx(classes.root, className)}>
      <Stepper
        classNames={classes}
        active={active}
        size="xs"
      >
        <Stepper.Step
          icon={
            <IconShoppingBagCheck
              size={22}
              stroke={1.2}
            />
          }
          completedIcon={
            <IconShoppingBagCheck
              size={22}
              stroke={1.2}
            />
          }
          label="Новый"
          description={description(0)}
        />

        <Stepper.Step
          icon={
            <IconChecks
              size={22}
              stroke={1.2}
            />
          }
          completedIcon={
            <IconChecks
              size={22}
              stroke={1.2}
            />
          }
          label="Подтвержден"
          description={description(1)}
        />
        <Stepper.Step
          icon={
            <IconCubeSend
              size={22}
              stroke={1.2}
            />
          }
          completedIcon={
            <IconCubeSend
              size={22}
              stroke={1.2}
            />
          }
          label="Прием"
          description={description(2)}
        />
        <Stepper.Step
          icon={
            <IconBuildingWarehouse
              size={22}
              stroke={1.2}
            />
          }
          completedIcon={
            <IconBuildingWarehouse
              size={22}
              stroke={1.2}
            />
          }
          label="Склад"
          description={description(3)}
        />
        <Stepper.Step
          icon={
            <IconTruckDelivery
              size={22}
              stroke={1.2}
            />
          }
          completedIcon={
            <IconTruckDelivery
              size={22}
              stroke={1.2}
            />
          }
          label="Доставка"
          description={description(4)}
        />
      </Stepper>
    </Stack>
  );
};

export default StatusHistory;
