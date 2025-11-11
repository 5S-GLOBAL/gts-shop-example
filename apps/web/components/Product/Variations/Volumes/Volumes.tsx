'use client';

import * as React from 'react';
import cx from 'clsx';
import _uniqBy from 'lodash/uniqBy';
import { IProduct } from '#types';

import classes from './Volumes.module.css';
import { Text, Stack, Group, Box } from '@mantine/core';

const unitStr = (value: string | undefined) => {
  switch (value) {
    case 'ml':
      return 'мл';

    case 'oz':
      return 'унции';

    default:
      return null;
  }
};

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
  selected: string | undefined;
  onSelect: (value: string) => void;
}>;

function Volumes({ product, selected, onSelect, className }: Props) {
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
        inline
      >
        Объём
      </Text>

      <Group gap="xs">
        {sizes.map((v) => (
          <Box
            key={v.provider_id}
            className={cx(classes.badge, selected === v.size?.value && classes.active)}
            onClick={() => onSelect(v.size!.value)}
          >
            {v.size?.value} {unitStr(v.size?.unit)}
          </Box>
        ))}
      </Group>
    </Stack>
  );
}

export default Volumes;
