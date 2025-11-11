'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Left.module.css';
import { Anchor, Stack, Text } from '@mantine/core';

import { useHierarchicalMenu } from 'react-instantsearch';
import Items from './Items';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  initialValue?: string | undefined;
}>;

export const CATEGORIES_DEPTH = 5;

export const CATEGORIES_ATTRIBUTES = Array.from(
  { length: CATEGORIES_DEPTH },
  (v, idx) => `categories.lvl${idx}`
);

const Left: React.FC<Props> = ({ initialValue, className }) => {
  const { items, refine, createURL } = useHierarchicalMenu({
    attributes: CATEGORIES_ATTRIBUTES,
    showParentLevel: true,
  });

  // const filteredItems = React.useMemo(() => {
  //   const findSubtree = (
  //     nodes: NonNullable<typeof items>,
  //     path: string | undefined
  //   ): typeof items => {
  //     for (const item of nodes) {
  //       if (item.value === path) {
  //         const isNull = item.data === null;
  //         const hasItems = item.data && item.data.length > 0;
  //         console.log('path: ', item);

  //         return isNull || hasItems ? item.data || [] : nodes;
  //       }

  //       if (item.data) {
  //         const result = findSubtree(item.data, path);
  //         if (result) return result;
  //       }
  //     }

  //     return nodes;
  //   };

  //   return curr ? findSubtree(items, curr.path) : items;
  // }, [curr, items]);

  React.useEffect(() => {
    if (!initialValue) {
      return;
    }

    refine(initialValue);
  }, [initialValue, refine]);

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
