import * as React from 'react';
import cx from 'clsx';

import classes from './Congratulations.module.css';
import { ActionIcon, Text, Group, Stack, rem, Button, Box } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onSubmit: () => void;
}>;

const Congratulations: React.FC<Props> = ({ onSubmit, className }) => {
  return (
    <Box className={cx(classes.root, className)}>
      <Group justify="end">
        <ActionIcon
          variant="subtle"
          size={54}
          // onClick={onClose}
        >
          <IconX
            stroke={1.2}
            size={32}
          />
        </ActionIcon>
      </Group>

      <Stack className={classes.body}>
        <Text
          inline
          size={rem(24)}
        >
          Добро пожаловать!
        </Text>

        <Text c="dimmed">
          Благодарим за регистрацию в нашем интернет-магазине! Теперь вы — часть сообщества, где
          ценят изысканные ароматы, стиль и индивидуальность.
        </Text>

        <Button
          tt="uppercase"
          size="lg"
          fz="sm"
          fw={400}
          radius={0}
          onClick={onSubmit}
        >
          Заполнить профиль
        </Button>
      </Stack>
    </Box>
  );
};

export default Congratulations;
