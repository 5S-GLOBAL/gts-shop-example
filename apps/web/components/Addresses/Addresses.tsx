import * as React from 'react';
import cx from 'clsx';

import classes from './Addresses.module.css';
import { Button, Drawer, Stack } from '@mantine/core';

import Header from './Header';
import Add from './Add';
import List from './List';

import { IAddress } from '#types';
import { useAddresses } from '#hooks/useAddresses/useAddresses.ts';
import { useToggle } from '@mantine/hooks';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  opened: boolean;
  onClose: () => void;
  mode?: 'list' | 'form';
  closeOnCreate?: boolean;
}>;

const Addresses: React.FC<Props> = ({
  opened,
  mode: initialMode,
  onClose,
  closeOnCreate = false,
  className,
}) => {
  const [mode, toggle] = useToggle(['list', 'form'] as const);
  const { items, create } = useAddresses();

  React.useEffect(() => {
    if (!initialMode) {
      return;
    }

    toggle(initialMode);
  }, [initialMode, toggle]);

  const handleCreate = async (values: Omit<IAddress, 'id'>) => {
    await create(values);
    toggle('list');

    if (closeOnCreate) onClose();
  };

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="lg"
      padding={0}
      withCloseButton={false}
    >
      <Stack
        className={cx(classes.root, className)}
        gap="xl"
      >
        <Header
          className={classes.header}
          onClose={onClose}
        />

        <Stack
          className={classes.body}
          gap="xl"
        >
          {mode === 'form' && (
            <Add
              onSuccess={handleCreate}
              onCancel={() => toggle('list')}
            />
          )}

          {mode === 'list' && (
            <>
              <Button
                tt="uppercase"
                size="md"
                fz="xs"
                fw={400}
                radius={0}
                variant="light"
                onClick={() => toggle('form')}
              >
                Новый адрес
              </Button>

              <List items={items} />
            </>
          )}
        </Stack>
      </Stack>
    </Drawer>
  );
};

export default Addresses;
