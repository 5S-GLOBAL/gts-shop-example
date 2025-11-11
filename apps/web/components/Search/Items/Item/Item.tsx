import * as React from 'react';

import classes from './Item.module.css';
import { Box, Stack, Text } from '@mantine/core';
import Price from './Price';

import { IProductHit } from '#providers/SearchProvider';
import { IProductsContext } from '#providers/ProductsProvider/ProductsProvider.tsx';
import Sizes from './Sizes';

import Image from 'next/image';
import Link from 'next/link';
import { imageLoader } from '#utils/cdnImageLoader';

type Props = {
  hit: IProductHit;
  calcPrice: IProductsContext['calcPrice'];
  onNavigate: (slug: string) => void;
};

function Item({ hit, calcPrice, onNavigate }: Props) {
  const src = hit.images[0];

  const { price, price_street, discount } = calcPrice({
    price: hit.price,
    price_street: hit.price_street,
    exchange_to: 'RUB',
  });

  return (
    <Box
      className={classes.root}
      onClick={() => onNavigate(hit.slug)}
    >
      {discount > 0 && (
        <Box className={classes.discount}>
          <Text
            size="xs"
            fw={500}
          >
            {discount} %
          </Text>
        </Box>
      )}

      <Box className={classes.images}>
        <Image
          loader={imageLoader}
          alt={hit.name}
          src={src!}
          fill
          sizes="(max-width: 840px) 640px, (min-width: 840px) 480px"
        />
      </Box>

      <Price
        className={classes.price}
        price={price}
        price_street={price_street}
      />

      <Box className={classes.options}>
        <Sizes values={hit.sizes} />
      </Box>

      <Stack
        className={classes.name}
        gap={0}
      >
        <Text
          size="md"
          fw={500}
          lineClamp={1}
        >
          {hit.brand.name}
        </Text>

        <Text
          component={Link}
          href={`/p/${hit.slug}`}
          lh={1.2}
          size="sm"
          lineClamp={1}
          inline
        >
          {hit.name}
        </Text>
      </Stack>
    </Box>
  );
}

export default Item;
