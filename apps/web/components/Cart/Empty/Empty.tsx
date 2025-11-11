import * as React from 'react';
import cx from 'clsx';

import classes from './Empty.module.css';
import { Center, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconShoppingBagSearch } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Empty: React.FC<Props> = ({ className }) => {
  return (
    <Center className={cx(classes.root, className)}>
      <Stack
        align="center"
        gap="xl"
      >
        <ThemeIcon
          size={96}
          variant="transparent"
          color="gray"
        >
          <IconShoppingBagSearch
            size={96}
            stroke={1}
          />
        </ThemeIcon>

        <Text
          ta="center"
          size="md"
          c="dimmed"
        >
          Здесь пока ничего нет. <br />
          Добавьте понравившиеся товары и возвращайтесь сюда за покупками.
        </Text>
      </Stack>
    </Center>
  );
};

export default Empty;
