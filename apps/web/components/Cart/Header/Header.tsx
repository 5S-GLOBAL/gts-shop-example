import * as React from 'react';
import cx from 'clsx';

import classes from './Header.module.css';
import { Text, Group, rem, ActionIcon, Divider, Stack, Badge } from '@mantine/core';
import { IconTrash, IconX } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  totalQty: number;
  onClose: () => void;
  onClean: () => void;
}>;

const Header: React.FC<Props> = ({ totalQty, onClean, onClose, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap={0}
      pt={{ base: 'sm', sm: 'sm', md: 'xl' }}
      px={{ base: 'sm', md: 'xl' }}
    >
      <Group
        className={classes.header}
        justify="space-between"
      >
        <Group>
          <Text
            size={rem(32)}
            fw={600}
          >
            Корзина
          </Text>

          {totalQty > 0 && (
            <>
              <Text size={rem(32)}>/</Text>
              <Text size={rem(32)}>{totalQty} шт.</Text>
            </>
          )}
        </Group>

        <Group>
          <ActionIcon
            variant="subtle"
            size={48}
            onClick={onClean}
          >
            <IconTrash
              stroke={1.2}
              size={32}
            />
          </ActionIcon>

          <Divider orientation="vertical" />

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
      </Group>

      {totalQty > 0 && (
        <Badge
          color="green"
          size="lg"
          radius={0}
        >
          Бесплатная доставка
        </Badge>
      )}
    </Stack>
  );
};

export default Header;
