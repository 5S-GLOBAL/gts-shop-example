import * as React from 'react';
import cx from 'clsx';

import classes from './Empty.module.css';
import { Text, Center, Stack, ThemeIcon, Button } from '@mantine/core';
import { IconBasketSearch, IconShoppingBagSearch } from '@tabler/icons-react';
import Link from 'next/link';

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
          Ваш список заказов пока пуст! <br />
          Не упустите возможность насладиться нашими эксклюзивными предложениями и уникальными
          продуктами. <br />
          Перейдите в наш каталог и найдите то, что вдохновит вас сегодня.
        </Text>

        <Button
          component={Link}
          href="/c"
          tt="uppercase"
          size="lg"
          fz="sm"
          fw={400}
          leftSection={
            <IconBasketSearch
              stroke={1}
              size={32}
            />
          }
        >
          Каталог
        </Button>
      </Stack>
    </Center>
  );
};

export default Empty;
