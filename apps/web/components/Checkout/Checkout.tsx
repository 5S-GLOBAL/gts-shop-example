'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Checkout.module.css';
import { Button, Container } from '@mantine/core';

import Body from './Body';
import Total from './Total';

import { useRouter } from 'next/navigation';
import { useProducts } from '#providers/ProductsProvider/ProductsProvider';
import { useAuth } from '#providers/AuthProvider';
import { useOrders } from '#hooks/useOrders';

import { useForm, FormProvider } from 'react-hook-form';
import { checkoutSchema, ICheckoutValues, PHONE_OPTIONS } from '#forms/Checkout';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from '@react-input/mask';
import { ICartActionTypes } from '#providers/ProductsProvider/cartReducer/cartReducer';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Checkout: React.FC<Props> = ({ className }) => {
  const router = useRouter();
  const { cart, dispatch } = useProducts();
  const { profile } = useAuth();
  const { isLoading: orderLoading, create } = useOrders();
  const { totalQty } = cart;

  const methods = useForm<ICheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      delivery_type: 'courier',
      recipient: {
        phone: profile?.phone && format(profile?.phone, PHONE_OPTIONS),
        email: profile?.email,
        first_name: profile?.first_name,
        last_name: profile?.last_name,
        middle_name: profile?.middle_name,
      },
      passport: profile?.passport || undefined,
      marketing_consent: true,
      personal_data_consent: true,
    },
  });

  const onSubmit = async (values: ICheckoutValues) => {
    const items = Object.values(cart.items).map((item) => ({
      quantity: item.quantity,
      variant_id: item.variant_id,
      product_id: item.product.id,
      price: item.price,
    }));

    const order = await create({ ...values, items });

    dispatch({
      type: ICartActionTypes.CLEAR_ITEMS,
      payload: null,
    });

    router.push(`/customer/orders/${order.id}`);
  };

  const onError = (errors: unknown) => {
    console.log('errors: ', errors);
  };

  return (
    <FormProvider {...methods}>
      <Container
        className={cx(classes.root, className)}
        size="xl"
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Body
          className={classes.body}
          cart={cart}
        />

        <Total
          className={classes.total}
          cart={cart}
        >
          <Button
            tt="uppercase"
            size="lg"
            fz="sm"
            fw={400}
            radius={0}
            loading={orderLoading}
            disabled={totalQty === 0}
            onClick={() => methods.handleSubmit(onSubmit, onError)()}
          >
            оплатить
          </Button>
        </Total>
      </Container>
    </FormProvider>
  );
};

export default Checkout;
