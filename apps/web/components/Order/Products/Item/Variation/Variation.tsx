'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Variation.module.css';
import { Text, Group } from '@mantine/core';

import { IProduct } from '#types/products';
import { VOLUMES } from '#components/Product/Variations/hooks/useVariants';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  variation: IProduct['variants'][0];
}>;

const Variation: React.FC<Props> = ({ variation, className }) => {
  const { color, size, barcode } = variation;

  const isVolume = size && VOLUMES.includes(size.unit);
  const isSize = !isVolume && size;
  const isColor = !!color;

  return (
    <Group className={cx(classes.root, className)}>
      {isVolume && <Text size="xs">ОБЪЁМ: {size.value} мл</Text>}

      {isSize && <Text size="xs">РАЗМЕР: {size.value}</Text>}

      {isColor && <Text size="xs">ЦВЕТ: {color.value}</Text>}

      {barcode && <Text size="xs">АРТИКУЛ: {barcode}</Text>}
    </Group>
  );
};

export default Variation;
