import * as React from 'react';
import { useInterval } from '@mantine/hooks';

import dayjs from '#utils/dayjs';

export interface IExpiry {
  expired: boolean;
  value: string;
}

const durationFrom = (startDate: Date | string): IExpiry => {
  const seconds = dayjs(startDate).diff(dayjs(), 'seconds');
  if (seconds < 0) return { expired: true, value: '00:00' };

  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds / 60) % 60;
  const s = seconds % 60;

  const value = [h, m, s]
    .map((v) => (v < 10 ? '0' + v : v))
    .filter((v, i) => v !== '00' || i > 0)
    .join(':');

  return { expired: false, value };
};

function useExpiredAt(date: Date | string, callback?: () => void) {
  const [value, setValue] = React.useState<IExpiry>(durationFrom(date));

  const interval = useInterval(() => {
    const newValue = durationFrom(date);
    setValue(newValue);

    if (newValue.expired && callback) callback();
  }, 1000);

  React.useEffect(() => {
    interval.start();

    return () => {
      interval.stop();
    };
  }, [interval]);

  return value;
}

export default useExpiredAt;
