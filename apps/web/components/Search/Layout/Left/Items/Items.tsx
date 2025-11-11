import * as React from 'react';
import cx from 'clsx';

import classes from './Items.module.css';
import { Anchor, Stack, Text } from '@mantine/core';
import { useHierarchicalMenu } from 'react-instantsearch';

type Props = Pick<ReturnType<typeof useHierarchicalMenu>, 'items' | 'createURL'> & {
  className?: string;
  onNavigate(value: string): void;
};

function Items({ items, createURL, onNavigate, className }: Props) {
  const handleClick = (value: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    e.preventDefault();

    onNavigate(value);
  };

  const refinedClass = (item: (typeof items)[0]): string | undefined => {
    if (!item.isRefined) {
      return;
    }

    const children = item.data || [];
    const hasRefinedChildren = !!children.find((item) => item.isRefined);

    return hasRefinedChildren ? classes.selected : classes.active;
  };

  return (
    <Stack
      className={cx(classes.root, className)}
      gap={4}
    >
      {items.map((item) => (
        <Stack
          key={item.value}
          gap={4}
        >
          <Anchor
            className={cx(classes.item, refinedClass(item))}
            key={item.value}
            onClick={handleClick(item.value)}
          >
            {item.label}

            <Text
              size="sm"
              c="dimmed"
              fw={600}
              inline
            >
              {item.count}
            </Text>
          </Anchor>

          {(item.data || []).length > 0 && (
            <Items
              items={item.data || []}
              createURL={createURL}
              onNavigate={onNavigate}
            />
          )}
        </Stack>
      ))}
    </Stack>
  );
}

export default Items;
