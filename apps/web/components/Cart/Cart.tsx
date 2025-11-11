import * as React from 'react';
import cx from 'clsx';
import { useRouter } from 'next/navigation';

import classes from './Cart.module.css';
import { Box, Button, Drawer, Stack, Text } from '@mantine/core';

import Header from './Header';
import Body from './Body';
import Total from './Total';
import Empty from './Empty';

import { useProducts } from '#providers/ProductsProvider/ProductsProvider';
import { useAuth } from '#providers/AuthProvider';
import { ICartActionTypes } from '#providers/ProductsProvider/cartReducer/cartReducer';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  opened: boolean;
  onClose: () => void;
}>;

const Cart: React.FC<Props> = ({ opened, onClose, className }) => {
  const { cart, dispatch } = useProducts();
  const { profile, open: signInOpen, setSuccessUrl } = useAuth();
  const router = useRouter();

  const { totalQty, items } = cart;
  const cartItems = Object.values(items);

  const handleClean = () => {
    dispatch({
      type: ICartActionTypes.CLEAR_ITEMS,
      payload: null,
    });

    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const handleSubmit = () => {
    if (profile) {
      router.push('/checkout');
      onClose();

      return;
    }

    setSuccessUrl('/checkout');
    signInOpen();
    onClose();
  };

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="lg"
      padding={0}
      withCloseButton={false}
      keepMounted={false}
    >
      <Stack
        className={cx(classes.root, className)}
        gap="xl"
      >
        <Box className={classes.header}>
          <Header
            totalQty={cart.totalQty}
            onClean={handleClean}
            onClose={handleClose}
          />
        </Box>

        {totalQty > 0 ? (
          <Body
            className={classes.body}
            items={cartItems}
          />
        ) : (
          <Empty className={classes.body} />
        )}

        <Box className={classes.total}>
          <Total cart={cart}>
            <Stack gap={4}>
              <Button
                tt="uppercase"
                size="lg"
                fz="sm"
                fw={400}
                radius={0}
                disabled={totalQty === 0}
                onClick={handleSubmit}
              >
                оформить заказ
              </Button>

              {!profile && (
                <Text
                  size="sm"
                  c="dimmed"
                  ta="center"
                >
                  Для начала перенаправим вас на страницу входа
                </Text>
              )}
            </Stack>
          </Total>
        </Box>
      </Stack>
    </Drawer>
  );
};

export default Cart;
