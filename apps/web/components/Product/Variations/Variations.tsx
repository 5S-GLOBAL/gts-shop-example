'use client';

import * as React from 'react';
import cx from 'clsx';
import { IProduct } from '#types';

import classes from './Variations.module.css';
import { Box, Button, Stack } from '@mantine/core';
import { IconHeart } from '@tabler/icons-react';

import Sizes from './Sizes';
import Colors from './Colors';
import Volumes from './Volumes';
import Price from './Price';

import { useVariants } from './hooks/useVariants';
import { useProducts } from '#providers/ProductsProvider/ProductsProvider';
import { ICartActionTypes } from '#providers/ProductsProvider/cartReducer/cartReducer';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
}>;

const Variations: React.FC<Props> = ({ product, className }) => {
  const [loading, setLoading] = React.useState<boolean>(false);

  const { variant, color, size, isVolume, isSize, isColor, updateColor, updateSize } =
    useVariants(product);

  const { dispatch, checkInCart } = useProducts();

  const inCart = variant && checkInCart(product, variant);

  const handleAddToCart = () => {
    if (!variant) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      dispatch({
        type: ICartActionTypes.ADD_ITEM,
        payload: { product, variant, quantity: 1 },
      });

      setLoading(false);
    }, 300);
  };

  const handleRemoveFromCart = () => {
    if (!variant) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      dispatch({
        type: ICartActionTypes.REMOVE_ITEM,
        payload: { product, variant },
      });

      setLoading(false);
    }, 200);
  };

  return (
    <Stack
      className={cx(classes.root, className)}
      gap={0}
    >
      <Stack
        mb="xl"
        gap="lg"
      >
        {isColor && (
          <Colors
            product={product}
            selected={color}
            onSelect={updateColor}
          />
        )}

        {isSize && (
          <Sizes
            product={product}
            selected={size}
            onSelect={updateSize}
          />
        )}

        {isVolume && (
          <Volumes
            product={product}
            selected={size}
            onSelect={updateSize}
          />
        )}
      </Stack>

      <Price product={product} />

      <Box className={classes.cart}>
        {inCart ? (
          <Button
            fullWidth
            size="lg"
            radius={0}
            variant="light"
            color="red"
            fz="sm"
            tt="uppercase"
            fw={400}
            disabled={!variant}
            loading={loading}
            onClick={handleRemoveFromCart}
          >
            Удалить из корзины
          </Button>
        ) : (
          <Button
            fullWidth
            size="lg"
            fz="sm"
            tt="uppercase"
            fw={400}
            radius={0}
            disabled={!variant || !variant.in_stock}
            loading={loading}
            onClick={handleAddToCart}
          >
            {variant?.in_stock ? 'Добавить в корзину' : 'Нет в наличии'}
          </Button>
        )}
      </Box>

      <Button
        variant="transparent"
        leftSection={<IconHeart stroke={1} />}
      >
        В избранное
      </Button>
    </Stack>
  );
};

export default Variations;
