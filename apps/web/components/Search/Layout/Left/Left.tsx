'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Left.module.css';
import { Anchor, Stack, Text } from '@mantine/core';

import { useHierarchicalMenu } from 'react-instantsearch';
import Items from './Items';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

export const CATEGORIES_DEPTH = 5;

const Left: React.FC<Props> = ({ className }) => {
  const { items, refine, createURL } = useHierarchicalMenu({
    attributes: Array.from({ length: CATEGORIES_DEPTH }, (v, idx) => `categories.lvl${idx}`),
    showParentLevel: true,
  });

  const handleClick = (value: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    e.preventDefault();

    refine(value);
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
            component={'a'}
            href={createURL(item.value)}
            onClick={handleClick(item.value)}
          >
            {item.label}

            <Text
              size="xs"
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
              onNavigate={refine}
            />
          )}
        </Stack>
      ))}
    </Stack>
  );
};

export default Left;
