import * as React from 'react';
import cx from 'clsx';

import classes from './Brand.module.css';
import { Button, Checkbox, CloseButton, Drawer, Input, Stack, Text, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconChevronDown, IconSearch, IconX } from '@tabler/icons-react';

import { useClearRefinements, useRefinementList } from 'react-instantsearch';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Brand: React.FC<Props> = ({ className }) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [opened, { open, close }] = useDisclosure(false);
  const [inputValue, setInputValue] = React.useState('');

  const { items, refine, searchForItems, isFromSearch } = useRefinementList({
    attribute: 'brand.name',
    limit: 2000,
    showMoreLimit: 50,
    sortBy: ['isRefined:desc', 'count'],
  });

  const { refine: clear, canRefine: canClean } = useClearRefinements({
    includedAttributes: ['brand.name'],
  });

  const selelectedCount = React.useMemo(() => {
    return items.filter((item) => item.isRefined).length;
  }, [items]);

  const handleChange = (item: (typeof items)[0]) => () => {
    refine(item.value);
    setInputValue('');
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.currentTarget.value;
    setInputValue(newValue);
    searchForItems(newValue);
  };

  const handleClear = () => {
    setInputValue('');
    searchForItems('');
  };

  const handleReset = () => {
    clear();
    close();
  };

  return (
    <>
      <Button
        className={cx(classes.root, className)}
        variant={canClean ? 'filled' : 'outline'}
        rightSection={
          canClean ? (
            <IconX
              stroke={1.5}
              size={18}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                clear();
              }}
            />
          ) : (
            <IconChevronDown
              stroke={1.5}
              size={18}
            />
          )
        }
        onClick={open}
      >
        <Group gap={8}>
          <Text
            fw={600}
            size="sm"
          >
            Бренд
          </Text>

          {selelectedCount > 0 && (
            <Text
              c="dimmed"
              size="sm"
              fw={600}
            >
              {selelectedCount}
            </Text>
          )}
        </Group>
      </Button>

      <Drawer
        classNames={{ body: classes.body }}
        opened={opened}
        onClose={close}
        withCloseButton={false}
      >
        <Stack
          className={classes.header}
          gap="sm"
        >
          <Group justify="space-between">
            <Text size="xl">Бренды</Text>

            <CloseButton
              size="lg"
              onClick={close}
            />
          </Group>

          <Input
            ref={inputRef}
            value={inputValue}
            onChange={handleSearch}
            size="sm"
            radius="sm"
            placeholder="Поиск бренда"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            leftSection={<IconSearch size={18} />}
            rightSection={
              <CloseButton
                variant="transparent"
                onClick={handleClear}
                style={{ display: isFromSearch ? undefined : 'none' }}
              />
            }
            rightSectionPointerEvents="auto"
          />
        </Stack>

        <Stack
          className={classes.items}
          gap={8}
        >
          {items.map((item, idx) => (
            <Checkbox
              key={idx}
              className={classes.item}
              classNames={{ label: classes.label, labelWrapper: classes.labelWrapper }}
              color="wine.0"
              iconColor="wine"
              size="xs"
              checked={item.isRefined}
              label={
                <>
                  <Text
                    size="sm"
                    lh={1}
                  >
                    {item.label}
                  </Text>

                  <Text
                    c="dimmed"
                    size="xs"
                    fw={500}
                  >
                    {item.count}
                  </Text>
                </>
              }
              onChange={handleChange(item)}
            />
          ))}
        </Stack>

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
            onClick={close}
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

export default Brand;
