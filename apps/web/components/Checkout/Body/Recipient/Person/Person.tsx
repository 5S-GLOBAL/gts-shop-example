import * as React from 'react';
import cx from 'clsx';

import classes from './Person.module.css';
import { SimpleGrid, Text, TextInput } from '@mantine/core';
import Section from '../../Section';

import { useFormContext } from 'react-hook-form';
import { ICheckoutValues } from '#forms/Checkout';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Person: React.FC<Props> = ({ className }) => {
  const { register } = useFormContext<ICheckoutValues>();

  return (
    <Section className={cx(classes.root, className)}>
      <Text
        ta="right"
        fw={500}
        lh={1.2}
      >
        Ваши данные
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 1, md: 2 }}>
        <TextInput
          label="Фамилия"
          {...register('recipient.last_name')}
        />

        <TextInput
          label="Имя"
          {...register('recipient.first_name')}
        />

        <TextInput
          label="Отчество"
          description="обязательно, требуется службой доставки"
          {...register('recipient.middle_name')}
        />
      </SimpleGrid>
    </Section>
  );
};

export default Person;
