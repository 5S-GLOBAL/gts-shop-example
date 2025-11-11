import * as React from 'react';
import cx from 'clsx';

import classes from './Payment.module.css';
import { Text, Stack } from '@mantine/core';
import Section from '../Section';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Payment: React.FC<Props> = ({ className }) => {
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
          3 / 3
        </Text>

        <Text
          size="xl"
          fw={600}
          tt="uppercase"
        >
          Оплата
        </Text>
      </Section>

      <Section>
        <Text />

        <Stack gap="xs">
          <Text
            fw={500}
            inline
          >
            Почти готово!
          </Text>

          <Text>
            После нажатия кнопки «Оплатить» вы перейдёте на страницу оплаты, где сможете выбрать
            удобный для вас способ — банковская карта или СБП. <br />
          </Text>
        </Stack>
      </Section>
    </Stack>
  );
};

export default Payment;
