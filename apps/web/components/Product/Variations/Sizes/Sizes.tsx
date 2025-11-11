'use client';

import * as React from 'react';
import cx from 'clsx';
import _uniqBy from 'lodash/uniqBy';
import { IProduct } from '#types';

import classes from './Sizes.module.css';
import { Text, Stack, Group, Chip } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
  selected: string | undefined;
  onSelect: (value: string) => void;
}>;

function Sizes({ product, selected, onSelect, className }: Props) {
  let sizes = product.variants.filter((variant) => variant.size);

  sizes = _uniqBy(sizes, (variant) => variant.size?.value);

  if (sizes.length === 0) {
    return null;
  }

  return (
    <Stack className={cx(classes.root, className)}>
      <Text
        fw={500}
        tt="uppercase"
      >
        Размер
      </Text>

      <Chip.Group>
        <Group gap="xs">
          {sizes.map((variant) => (
            <Chip
              key={variant.provider_id}
              value={variant.size?.value}
              color="wine"
              variant="light"
              radius="md"
              size="md"
              checked={variant.size?.value === selected}
              onChange={(checked) => checked && variant.size && onSelect(variant.size?.value)}
            >
              {variant.size?.value}
            </Chip>
          ))}
        </Group>
      </Chip.Group>
    </Stack>
  );
}

export default Sizes;
