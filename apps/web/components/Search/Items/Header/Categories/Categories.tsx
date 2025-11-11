import * as React from 'react';
import cx from 'clsx';

import classes from './Categories.module.css';

import {
  ActionIcon,
  Box,
  Button,
  CloseButton,
  Drawer,
  Group,
  rem,
  Stack,
  Text,
} from '@mantine/core';

import { IconListTree } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';

import Left, { CATEGORIES_DEPTH } from '#components/Search/Layout/Left';
import { useClearRefinements } from 'react-instantsearch';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  handleScrollTop?: () => void;
}>;

const Categories: React.FC<Props> = ({ handleScrollTop, className }) => {
  const [opened, { open, close }] = useDisclosure(false);

  const { refine: clear, canRefine } = useClearRefinements({
    includedAttributes: Array.from(
      { length: CATEGORIES_DEPTH },
      (v, idx) => `categories.lvl${idx}`
    ),
  });

  const handleSubmit = () => {
    close();
    handleScrollTop?.();
  };

  const handleReset = () => {
    clear();
    close();
    handleScrollTop?.();
  };

  return (
    <>
      <ActionIcon
        className={cx(classes.root, className)}
        size={rem(36)}
        variant="light"
        color={canRefine ? 'red' : 'gray'}
        onClick={open}
      >
        <IconListTree />
      </ActionIcon>

      <Drawer
        classNames={{ body: classes.body }}
        opened={opened}
        onClose={close}
        keepMounted
        withCloseButton={false}
      >
        <Group
          className={classes.header}
          justify="space-between"
          pb="sm"
        >
          <Text fz="xl">Категория</Text>

          <CloseButton
            size="lg"
            onClick={close}
          />
        </Group>

        <Box className={classes.items}>
          <Left />
        </Box>

        <Stack
          className={classes.footer}
          gap="xs"
        >
          <Button
            fullWidth
            tt="uppercase"
            size="lg"
            fz="sm"
            fw={400}
            radius={0}
            onClick={handleSubmit}
          >
            Применить
          </Button>

          <Button
            variant="transparent"
            color="gray"
            onClick={handleReset}
          >
            Сбросить
          </Button>
        </Stack>
      </Drawer>
    </>
  );
};

export default Categories;
