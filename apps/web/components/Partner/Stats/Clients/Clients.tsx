import * as React from 'react';
import cx from 'clsx';

import { IReportCountResponse } from '#types';
import dayjs from '#utils/dayjs';

import classes from './Clients.module.css';
import { Stack, Text } from '@mantine/core';
import { Heatmap } from '@mantine/charts';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  value: IReportCountResponse;
}>;

const Clients: React.FC<Props> = ({ value, className }) => {
  const { data } = value;

  return (
    <Stack
      className={cx(classes.root, className)}
      align="center"
    >
      <Text>Клиенты</Text>

      <Heatmap
        data={data}
        rectSize={10}
        withTooltip
        withWeekdayLabels
        withMonthLabels
        getTooltipLabel={({ date, value }) =>
          `${dayjs(date).format('DD MMM, YYYY')} – ${value === null || value === 0 ? 'Нет клиентов' : `Новых клиентов: ${value}`}`
        }
      />
    </Stack>
  );
};

export default Clients;
