import * as React from 'react';
import cx from 'clsx';

import classes from './Header.module.css';
import { Text, Group, rem, ActionIcon, Stack } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onClose: () => void;
}>;

const Header: React.FC<Props> = ({ onClose, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap={0}
    >
      <Group
        className={classes.header}
        justify="space-between"
      >
        <Text
          size={rem(32)}
          fw={600}
        >
          Адреса доставки
        </Text>

        <ActionIcon
          variant="subtle"
          size={48}
          onClick={onClose}
        >
          <IconX
            stroke={1.2}
            size={32}
          />
        </ActionIcon>
      </Group>
    </Stack>
  );
};

export default Header;
