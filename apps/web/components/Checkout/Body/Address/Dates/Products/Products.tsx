import * as React from 'react';
import cx from 'clsx';

import classes from './Products.module.css';
import { Box, Group, Badge } from '@mantine/core';
import { ICartItem } from '#types';
import Link from 'next/link';

import Image from 'next/image';
import { imageLoader } from '#utils/cdnImageLoader';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  items: ICartItem[];
}>;

const Products: React.FC<Props> = ({ items, className }) => {
  return (
    <Group
      className={cx(classes.root, className)}
      gap={4}
    >
      {items.map(({ id, product, variant_id, quantity }) => (
        <Box
          component={Link}
          href={`/p/${product.slug}?v=${variant_id}`}
          target="_blank"
          key={id}
          className={classes.item}
        >
          <Image
            loader={imageLoader}
            alt={product.name}
            src={product.images[0]!.url}
            fill
          />

          {quantity > 1 && (
            <Badge
              className={classes.badge}
              variant="transparent"
            >
              x{quantity}
            </Badge>
          )}
        </Box>
      ))}
    </Group>
  );
};

export default Products;
