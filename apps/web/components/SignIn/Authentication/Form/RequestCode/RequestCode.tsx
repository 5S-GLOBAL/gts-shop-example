import * as React from 'react';
import cx from 'clsx';

import classes from './RequestCode.module.css';
import { Button, rem, Stack, Text } from '@mantine/core';

import PhoneField from '#components/Fields/PhoneField';
import { useForm } from 'react-hook-form';
import { IRequestCodeValues, requestCodeSchema } from './RequestCode.schema';
import { zodResolver } from '@hookform/resolvers/zod';

import { IRequestCodeQuery } from '#app/api/auth/request_code/route';
import { IAuthenticationSignedOut } from '../utils';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  state: IAuthenticationSignedOut;
  onRequestCode: (values: IRequestCodeQuery) => Promise<void>;
}>;

const RequestCode: React.FC<Props> = ({ onRequestCode, className }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const { register, handleSubmit } = useForm<IRequestCodeValues>({
    resolver: zodResolver(requestCodeSchema),
    defaultValues: {
      channel: 'phone',
    },
  });

  const onSubmit = async (values: IRequestCodeValues) => {
    setIsLoading(true);

    try {
      await onRequestCode(values);
    } finally {
      setIsLoading(false);
    }
  };

  const onError = (errors: unknown) => {
    console.log('errors: ', errors);
  };

  return (
    <Stack
      className={cx(classes.root, className)}
      component="form"
      gap="xl"
      align="center"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(onSubmit, onError)();
      }}
    >
      <Stack
        className={classes.header}
        gap="xs"
        align="center"
      >
        <Text
          inline
          size={rem(24)}
        >
          Введите номер телефона
        </Text>

        <Text
          c="dimmed"
          lh={1.4}
          ta="center"
        >
          На этот номер поступит смс с кодом подтверждения
        </Text>
      </Stack>

      <Stack
        className={classes.fields}
        gap="lg"
      >
        <PhoneField<IRequestCodeValues>
          data-autofocus
          register={register}
          name="address"
        />

        <Button
          tt="uppercase"
          size="lg"
          fz="sm"
          fw={400}
          radius={0}
          loading={isLoading}
          type="submit"
        >
          Получить код
        </Button>
      </Stack>
    </Stack>
  );
};

export default RequestCode;
