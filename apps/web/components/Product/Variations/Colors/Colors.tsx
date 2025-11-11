'use client';

import * as React from 'react';
import cx from 'clsx';
import _uniqBy from 'lodash/uniqBy';
import { IProduct } from '#types';

import classes from './Colors.module.css';
import { Text, Stack, Group, ColorSwatch, Tooltip, CheckIcon, rem } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
  selected: string | undefined;
  onSelect: (value: string) => void;
}>;

function Colors({ product, selected, onSelect, className }: Props) {
  let colors = product.variants.filter((variant) => variant.color);

  colors = _uniqBy(colors, (variant) => variant.color?.value);

  if (colors.length === 0) {
    return null;
  }

  return (
    <Stack className={cx(classes.root, className)}>
      <Text
        fw={500}
        tt="uppercase"
        inline
      >
        Цвет
      </Text>

      <Group gap="xs">
        {colors.map((variant) => (
          <Tooltip
            key={variant.provider_id}
            label={variant.color?.value}
            position="bottom"
          >
            <ColorSwatch
              component="button"
              style={{ color: '#fff', cursor: 'pointer' }}
              color={variant.color!.value}
              onClick={() => onSelect(variant.color!.value)}
            >
              {variant.color?.value === selected && (
                <CheckIcon style={{ width: rem(12), height: rem(12) }} />
              )}
            </ColorSwatch>
          </Tooltip>
        ))}
      </Group>
    </Stack>
  );
}

export default Colors;
