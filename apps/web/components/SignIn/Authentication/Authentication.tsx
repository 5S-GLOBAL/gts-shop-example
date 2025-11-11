import * as React from 'react';
import cx from 'clsx';

import classes from './Authentication.module.css';
import { ActionIcon, Box, Group, Stack, Text } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

import Form from './Form';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onSuccess: () => void;
  onClose: () => void;
}>;

const Authentication: React.FC<Props> = ({ onSuccess, onClose, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      justify="space-between"
    >
      <Group justify="end">
        <ActionIcon
          variant="subtle"
          size={54}
          onClick={onClose}
        >
          <IconX
            stroke={1.2}
            size={32}
          />
        </ActionIcon>
      </Group>

      <Box className={classes.body}>
        <Form onSuccess={onSuccess} />
      </Box>

      <Box className={classes.footer}>
        <Text
          size="sm"
          c="dimmed"
        >
          При входе и регистрации я даю{' '}
          <a
            target="_blank"
            href="/docs/consent-to-the-processing-of-personal-data"
          >
            согласие на обработку своих персональных данных
          </a>{' '}
          в соответствии с{' '}
          <a
            target="_blank"
            href="/docs/personal-data-processing-policy"
          >
            политикой обработки персональных данных
          </a>
        </Text>
      </Box>
    </Stack>
  );
};

export default Authentication;
