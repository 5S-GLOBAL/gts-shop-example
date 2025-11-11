import * as React from 'react';
import cx from 'clsx';
import { IAddress } from '#types';

import classes from './List.module.css';
import { ActionIcon, Group, Stack, Text } from '@mantine/core';
import { IconDotsVertical } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  items: IAddress[];
}>;

const List: React.FC<Props> = ({ items, className }) => {
  return (
    <Stack className={cx(classes.root, className)}>
      {items.map((item) => (
        <Group
          key={item.id}
          className={classes.item}
          justify="space-between"
          align="start"
          wrap="nowrap"
          gap="xl"
        >
          <Stack gap="xs">
            <Text
              inline
              fw={600}
            >
              {item.city}
            </Text>

            <Text
              c="dimmed"
              lh={1.2}
              size="sm"
            >
              {item.location}
            </Text>
          </Stack>

          <ActionIcon
            variant="light"
            size="md"
            c="grey"
          >
            <IconDotsVertical
              size={18}
              stroke={1}
            />
          </ActionIcon>
        </Group>
      ))}
    </Stack>
  );
};

export default List;
