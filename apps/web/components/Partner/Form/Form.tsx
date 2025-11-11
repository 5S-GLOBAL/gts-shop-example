import * as React from 'react';
import cx from 'clsx';

import classes from './Form.module.css';
import { Stack, Container, TextInput, Button, Alert } from '@mantine/core';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { IPartnerValues, partnerSchema } from '#forms/Partner';
import { IPartnerCreateQuery } from '#app/api/partners/route';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onSuccess: (value: IPartnerCreateQuery) => Promise<void>;
}>;

const Form: React.FC<Props> = ({ onSuccess, className }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IPartnerValues>({
    resolver: zodResolver(partnerSchema),
  });

  const onSubmit = async (values: IPartnerValues) => {
    setIsLoading(true);

    try {
      await onSuccess(values);
    } finally {
      setIsLoading(false);
    }
  };

  const onError = (errors: unknown) => {
    console.log('errors: ', errors);
  };

  return (
    <Container>
      <Stack
        className={cx(classes.root, className)}
        w={{ base: '100%', sm: '100%', md: '75%' }}
        component="form"
        gap="xl"
      >
        <Alert
          title="Добро пожаловать в нашу Партнерскую Программу"
          color="gray"
        >
          Не упустите возможность стать частью нашей партнерской сети и начните зарабатывать уже
          сегодня! Зарегистрируйтесь в программе, распространяйте уникальную ссылку или QR-код, и
          получайте стабильный доход от каждой покупки ваших клиентов.
        </Alert>

        <Stack
          gap={0}
          w={{ base: '100%', sm: '100%', md: '50%' }}
          align="start"
        >
          <TextInput
            w="100%"
            label="ИНН"
            description="ИНН Вашей организации или ИП"
            placeholder="1234567890"
            {...register('inn')}
            error={!!errors['inn']}
          />

          <Button
            mt="md"
            tt="uppercase"
            size="md"
            fz="xs"
            fw={400}
            radius={0}
            loading={isLoading}
            onClick={() => {
              handleSubmit(onSubmit, onError)();
            }}
          >
            Стать партнером
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
};

export default Form;
