import * as React from 'react';
import cx from 'clsx';

import classes from './Info.module.css';
import { Text, Stack, Group, ActionIcon, Collapse } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

import { IProfile } from '#types';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile;
}>;

const Info: React.FC<Props> = ({ profile, className }) => {
  const [opened, { toggle }] = useDisclosure(false);

  if (!profile.legal_entity) {
    return null;
  }

  const { legal_entity } = profile;

  return (
    <Stack className={cx(classes.root, className)}>
      <Text
        size="xl"
        fw={500}
      >
        Добро пожаловать, партнер!
      </Text>

      <Stack
        gap={0}
        mt="sm"
      >
        <Group
          wrap="nowrap"
          align="flex-start"
        >
          <Text fw={500}>{legal_entity.full_name}</Text>

          <ActionIcon
            variant="light"
            size="sm"
            onClick={toggle}
          >
            {opened ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
          </ActionIcon>
        </Group>

        <Collapse in={opened}>
          <Group gap="xs">
            <Text c="dimmed">ИНН:</Text>
            <Text>{legal_entity.inn}</Text>
          </Group>

          <Group>
            <Text c="dimmed">КПП:</Text>
            <Text>{legal_entity.kpp}</Text>
          </Group>

          <Text>{legal_entity.address_unstructured}</Text>
        </Collapse>
      </Stack>
    </Stack>
  );
};

export default Info;
