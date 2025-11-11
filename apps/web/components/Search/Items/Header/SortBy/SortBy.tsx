import * as React from 'react';
import cx from 'clsx';

import classes from './SortBy.module.css';
import { Button, Drawer, Stack, Radio } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconSortAscending, IconSortDescending } from '@tabler/icons-react';

import { useSortBy } from 'react-instantsearch';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const OPTIONS = [
  {
    title: 'Новые',
    label: 'Последнее обновленее',
    value: 'products/sort/updated_at:asc',
    Icon: IconSortAscending,
  },
  {
    title: 'Дешевле',
    label: 'Сначала дешевле',
    value: 'products/sort/price.amount:asc',
    Icon: IconSortAscending,
  },
  {
    title: 'Дороже',
    label: 'Сначала дороже',
    value: 'products/sort/price.amount:desc',
    Icon: IconSortDescending,
  },
  // {
  //   title: 'Sort by discount',
  //   label: 'Аrom the smallest discount',
  //   value: 'products/sort/discount_in_percent:asc',
  //   Icon: IconSortAscending,
  // },
];

const SortBy: React.FC<Props> = ({ className }) => {
  const [opened, { open, close }] = useDisclosure(false);
  const { currentRefinement, refine } = useSortBy({ items: OPTIONS });

  const currentOption = React.useMemo(() => {
    return OPTIONS.find((item) => item.value === currentRefinement) || OPTIONS[0];
  }, [currentRefinement]);

  const handleChange = (value: string | null) => {
    if (!value) {
      return;
    }

    refine(value);
    close();
  };

  return (
    <>
      <Button
        className={cx(classes.root, className)}
        variant="outline"
        rightSection={
          currentOption && (
            <currentOption.Icon
              size={18}
              stroke={1.5}
            />
          )
        }
        onClick={open}
      >
        {currentOption ? currentOption.title : 'Сортировать'}
      </Button>

      <Drawer
        classNames={{ title: classes.title }}
        opened={opened}
        onClose={close}
        title="Способы сортировки"
      >
        <Radio.Group
          value={currentOption?.value}
          onChange={handleChange}
        >
          <Stack>
            {OPTIONS.map((option) => (
              <Radio
                key={option.value}
                label={option.label}
                value={option.value}
              />
            ))}
          </Stack>
        </Radio.Group>
      </Drawer>
    </>
  );
};

export default SortBy;
