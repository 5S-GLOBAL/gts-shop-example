import * as React from 'react';
import cx from 'clsx';

import classes from './Location.module.css';
import { Button, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

import Section from '../../Section';
import Addresses from '#components/Addresses/Addresses.tsx';
import AddressSelect from './AddressSelect';

import { useFormContext, useWatch } from 'react-hook-form';
import { ICheckoutValues } from '#forms/Checkout';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Location: React.FC<Props> = ({ className }) => {
  const { setValue, control } = useFormContext<ICheckoutValues>();
  const value = useWatch({ control, name: 'delivery_address.id' });

  const [key, setKey] = React.useState(0);
  const [opened, { open, close }] = useDisclosure(false);

  const handleClose = () => {
    setKey((curr) => curr + 1);
    close();
  };

  return (
    <>
      <Section className={cx(classes.root, className)}>
        <Text
          ta="right"
          fw={500}
          lh={1.2}
        >
          Адрес доставки
        </Text>

        <Stack align="start">
          <AddressSelect
            key={key}
            value={value}
            onChange={(value: string) => setValue('delivery_address.id', value)}
          />

          <Button
            tt="uppercase"
            size="md"
            fz="xs"
            fw={400}
            radius={0}
            variant="light"
            onClick={open}
          >
            Добавить адрес
          </Button>
        </Stack>
      </Section>

      <Addresses
        opened={opened}
        mode="form"
        onClose={handleClose}
        closeOnCreate
      />
    </>
  );
};

export default Location;
