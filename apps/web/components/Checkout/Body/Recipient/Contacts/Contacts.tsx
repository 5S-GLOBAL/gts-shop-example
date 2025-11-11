'use client';

import * as React from 'react';
import cx from 'clsx';
import { useMask } from '@react-input/mask';

import classes from './Contacts.module.css';
import { Box, SimpleGrid, Text, TextInput } from '@mantine/core';
import Section from '../../Section';

import { useFormContext } from 'react-hook-form';
import { ICheckoutValues, PHONE_OPTIONS } from '#forms/Checkout';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Contacts: React.FC<Props> = ({ className }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ICheckoutValues>();

  const phoneInput = useMask(PHONE_OPTIONS);

  const phoneField = register('recipient.phone');

  return (
    <Section className={cx(classes.root, className)}>
      <Text
        ta="right"
        fw={500}
        lh={1.2}
      >
        Контакты
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 1, md: 2 }}>
        <TextInput
          {...phoneField}
          ref={(e) => {
            phoneField.ref(e);
            phoneInput.current = e as HTMLInputElement;
          }}
          label="Телефон"
          error={!!errors['recipient']?.['phone']}
        />

        <Box />

        <TextInput
          {...register('recipient.email')}
          label="E-mail"
          description="Необходим для отправки чека"
          error={!!errors['recipient']?.['email']}
        />
      </SimpleGrid>
    </Section>
  );
};

export default Contacts;
