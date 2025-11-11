import * as React from 'react';
import cx from 'clsx';

import classes from './Menu.module.css';
import {
  Anchor,
  CloseIcon,
  Divider,
  Drawer,
  Group,
  rem,
  ScrollArea,
  Stack,
  Text,
} from '@mantine/core';

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { useAuth } from '#providers/AuthProvider';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  opened: boolean;
  onClose: () => void;
}>;

const Menu: React.FC<Props> = ({ opened, onClose, className }) => {
  const { profile, open } = useAuth();

  const handleClick = () => {
    onClose();

    if (profile) {
      redirect('/customer');
    } else {
      open();
    }
  };

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      size="75vw"
      padding="md"
      hiddenFrom="sm"
      withCloseButton={false}
    >
      <ScrollArea className={cx(classes.root, className)}>
        <Stack gap="xl">
          <Group justify="space-between">
            <Text
              size="xl"
              fw={500}
            >
              Меню
            </Text>

            <CloseIcon
              size={rem(24)}
              onClick={onClose}
            />
          </Group>

          <Stack>
            <Link href="/c">Каталог</Link>
            <Link href="/b">Бренды</Link>
            <Link href="/c">Новинки</Link>
            <Link href="/partners">Партнерская программа</Link>
          </Stack>

          <Divider />

          <Stack>
            <Anchor onClick={handleClick}>Личный кабинет</Anchor>
          </Stack>
        </Stack>
      </ScrollArea>
    </Drawer>
  );
};

export default Menu;
