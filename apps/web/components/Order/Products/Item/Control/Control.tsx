import * as React from 'react';
import cx from 'clsx';

import classes from './Control.module.css';
import { ActionIcon, Text, Group, Transition } from '@mantine/core';
import { IconMinus, IconPlus, IconX } from '@tabler/icons-react';

const MIN_COUNT = 1;
const MAX_COUNT = 5;

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  count: number;
  opened: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}>;

const Control: React.FC<Props> = ({
  opened,
  count,
  onIncrease,
  onDecrease,
  onRemove,
  className,
}) => {
  return (
    <Transition
      mounted={opened}
      transition="fade-left"
      duration={400}
      timingFunction="ease"
    >
      {(styles) => (
        <Group
          className={cx(classes.root, className)}
          style={styles}
        >
          <Group gap="xs">
            <ActionIcon
              size={24}
              variant="light"
              radius="xl"
              disabled={count === MIN_COUNT}
              onClick={onDecrease}
            >
              <IconMinus
                size={16}
                stroke={1}
              />
            </ActionIcon>

            <Text>{count}</Text>

            <ActionIcon
              size={24}
              variant="light"
              radius="xl"
              disabled={count >= MAX_COUNT}
              onClick={onIncrease}
            >
              <IconPlus
                size={16}
                stroke={1}
              />
            </ActionIcon>
          </Group>

          <ActionIcon
            size={28}
            variant="light"
            radius="xl"
            onClick={onRemove}
          >
            <IconX
              size={18}
              stroke={1}
            />
          </ActionIcon>
        </Group>
      )}
    </Transition>
  );
};

export default Control;
