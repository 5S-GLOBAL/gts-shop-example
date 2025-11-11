'use client';

import * as React from 'react';
import cx from 'clsx';
import { ICart } from '#types';

import classes from './Address.module.css';
import { Stack, Text } from '@mantine/core';

import Section from '../Section';
import Delivery from './Delivery';
import Dates from './Dates';
import Location from './Location';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  cart: ICart;
}>;

const Address: React.FC<Props> = ({ cart, className }) => {
  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
    >
      <Section>
        <Text
          size="xl"
          fw={600}
          ta="right"
        >
          1 / 3
        </Text>

        <Text
          size="xl"
          fw={600}
          tt="uppercase"
        >
          Адрес и способ доставки
        </Text>
      </Section>

      <Delivery className={classes.section} />
      <Location className={classes.section} />

      <Dates
        className={classes.section}
        cart={cart}
      />
    </Stack>
  );
};

export default Address;
