import * as React from 'react';
import cx from 'clsx';

import classes from './Empty.module.css';
import { Stack, Text } from '@mantine/core';
import { IconFileInvoice } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Empty: React.FC<Props> = ({ className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      align="center"
    >
      <IconFileInvoice
        size={96}
        stroke={1}
        color="var(--mantine-color-gray-6)"
      />

      <Text
        c="dimmed"
        size="xl"
      >
        У вас пока нет вознаграждений
      </Text>
    </Stack>
  );
};

export default Empty;
