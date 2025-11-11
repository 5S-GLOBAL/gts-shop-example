import * as React from 'react';
import cx from 'clsx';

import classes from './Status.module.css';
import { Badge } from '@mantine/core';
import { IReward } from '#types/payments.ts';

const statusText = (value: IReward['status']): { color: string; text: string } => {
  switch (value) {
    case 'charged':
      return { color: 'orange', text: 'Начислено' };

    case 'pay':
      return { color: 'green', text: 'Выплачено' };

    default:
      return { color: 'gray', text: 'Неизвестно' };
  }
};

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  status: IReward['status'];
}>;

const Status: React.FC<Props> = ({ status, className }) => {
  const { color, text } = statusText(status);

  return (
    <Badge
      className={cx(classes.root, className)}
      color={color}
      size="sm"
    >
      {text}
    </Badge>
  );
};

export default Status;
