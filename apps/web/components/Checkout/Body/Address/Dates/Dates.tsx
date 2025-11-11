import * as React from 'react';
import cx from 'clsx';

import classes from './Dates.module.css';
import { Stack, Text } from '@mantine/core';

import { ICart } from '#types';
import Section from '../../Section';
import Products from './Products';
import Total from './Total';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  cart: ICart;
}>;

const Dates: React.FC<Props> = ({ cart, className }) => {
  return (
    <Section className={cx(classes.root, className)}>
      <Text
        ta="right"
        fw={500}
        lh={1.2}
      >
        Дата доставки
      </Text>

      <Stack>
        <Products items={Object.values(cart.items)} />

        <Text>
          Ориентировочное время доставки <br /> <b>с 14 по 21 октября</b>
        </Text>

        <Total cart={cart} />
      </Stack>
    </Section>
  );
};

export default Dates;
