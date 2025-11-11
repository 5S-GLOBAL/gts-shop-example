import * as React from 'react';
import cx from 'clsx';

import classes from './StatusBadge.module.css';
import { Badge } from '@mantine/core';
import { IPayment } from '#types';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  payment: IPayment | null;
}>;

const statusName = (value: IPayment['status'] | undefined) => {
  switch (value) {
    case 'succeeded':
      return ['Оплачен', undefined];

    case 'pending':
      return ['В процессее', 'green'];

    default:
      return ['Ожидает оплаты', 'orange'];
  }
};

const StatusBadge: React.FC<Props> = ({ payment, className }) => {
  const [text, color] = statusName(payment?.status);

  return (
    <Badge
      className={cx(classes.root, className)}
      color={color}
    >
      {text}
    </Badge>
  );
};

export default StatusBadge;
