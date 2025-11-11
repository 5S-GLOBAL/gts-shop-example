'use client';

import * as React from 'react';
import cx from 'clsx';

import { IOrder } from '#types';
import { priceFormat } from '#utils/priceFormat';

import classes from './Item.module.css';
import { Box, Group, Text } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

import Link from 'next/link';
import Image from 'next/image';
import { imageLoader } from '#utils/cdnImageLoader';

import Variation from './Variation';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  item: IOrder['items'][0];
}>;

const Item: React.FC<Props> = ({ item, className }) => {
  const { product, variant_id, price, quantity } = item;

  const variant = React.useMemo(() => {
    return product.variants.find((v) => v.provider_id === variant_id);
  }, [product, variant_id]);

  return (
    <Box className={cx(classes.root, className)}>
      <Box className={classes.image}>
        {product.images[0] && (
          <Image
            loader={imageLoader}
            alt={product.name}
            src={product.images[0]?.url}
            fill
          />
        )}

        {quantity > 1 && (
          <Group
            className={classes.badge}
            gap={0}
          >
            <IconX
              size={14}
              stroke={2}
            />

            <Text
              fw={600}
              size="sm"
            >
              {quantity}
            </Text>
          </Group>
        )}
      </Box>

      <Box className={classes.name}>
        <Text
          component={Link}
          href={`/p/${product.slug}?v=${variant_id}`}
          size="md"
          fw={500}
          lh={1.2}
        >
          {product.name}
        </Text>
      </Box>

      <Box className={classes.brand}>
        <Text c="dimmed">{product.brand.name}</Text>
      </Box>

      <Box className={classes.price}>
        <Text
          size="lg"
          fw={600}
        >
          {priceFormat(price)}
        </Text>
      </Box>

      {variant && (
        <Box className={classes.variation}>
          <Variation variation={variant} />
        </Box>
      )}
    </Box>
  );
};

export default Item;
