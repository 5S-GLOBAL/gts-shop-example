import * as React from 'react';
import cx from 'clsx';

import classes from './Recipient.module.css';
import { Text, Stack } from '@mantine/core';
import Section from '../Section';

import Person from './Person';
import Passport from './Passport';
import Contacts from './Contacts';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Recipient: React.FC<Props> = ({ className }) => {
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
          2 / 3
        </Text>

        <Text
          size="xl"
          fw={600}
          tt="uppercase"
        >
          Информация о получателе
        </Text>
      </Section>

      <Contacts />

      <Person />

      <Passport />
    </Stack>
  );
};

export default Recipient;
