'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Profile.module.css';
import {
  Button,
  Checkbox,
  Group,
  Radio,
  rem,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';

import { createSuggestions } from '@dadata/suggestions';
import '@dadata/suggestions/styles';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useAuth } from '#providers/AuthProvider';
import { IProfileValues, profileSchema } from '#forms/Profile';
import AvatarField from '#components/Fields/AvatarField';

import { useMask } from '@react-input/mask';
import { DateInput } from '@mantine/dates';
import Link from 'next/link';
import { IconLogout } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Profile: React.FC<Props> = ({ className }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const { profile, update, signOut } = useAuth();

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<IProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile!,
  });

  const token = process.env.NEXT_PUBLIC_DADATA_TOKEN!;
  const type = 'fms_unit';

  const issuedByInput = React.useRef<HTMLInputElement>(null);
  const issuedByField = register('passport.issued_by');

  const seriesInput = useMask({
    mask: '____',
    replacement: { _: /\d/ },
    showMask: true,
  });
  const seriesField = register('passport.series');

  const numberInput = useMask({
    mask: '______',
    replacement: { _: /\d/ },
    showMask: true,
  });
  const numberField = register('passport.number');

  React.useEffect(() => {
    if (!issuedByInput.current) {
      return;
    }

    createSuggestions(issuedByInput.current, {
      token,
      type,
      hint: false,
      formatResult: (_value, _currentValue, suggestion) =>
        `${suggestion.data.code} — ${suggestion.data.name}`,
    });
  }, [token]);

  const onSubmit = async (values: IProfileValues) => {
    setIsLoading(true);

    try {
      await update?.(values);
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
      gap={rem(48)}
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(onSubmit, onError)();
      }}
    >
      <Stack gap="xs">
        <AvatarField
          value={watch('avatar')}
          onChange={(value: string) => setValue('avatar', value)}
        />

        <SimpleGrid cols={{ base: 1, sm: 1, md: 2 }}>
          <TextInput
            label="Фамилия"
            {...register('last_name')}
          />

          <TextInput
            label="Имя"
            {...register('first_name')}
          />

          <TextInput
            label="Отчество"
            description="обязательно, требуется службой доставки"
            {...register('middle_name')}
          />
        </SimpleGrid>

        <Radio.Group
          value={watch('gender')}
          onChange={(value: string) => setValue('gender', value as 'female' | 'male')}
        >
          <Group mt="xs">
            <Radio
              value="male"
              label="Мужчина"
            />

            <Radio
              value="female"
              label="Женщина"
            />
          </Group>
        </Radio.Group>
      </Stack>

      <Stack gap="xs">
        <Text size="lg">Паспорт гражданина РФ</Text>

        <SimpleGrid cols={{ base: 1, sm: 1, md: 2 }}>
          <Group wrap="nowrap">
            <TextInput
              {...seriesField}
              ref={(e) => {
                seriesField.ref(e);
                seriesInput.current = e as HTMLInputElement;
              }}
              label="Серия"
              placeholder="1111"
              error={!!errors.passport?.series}
            />

            <TextInput
              {...numberField}
              ref={(e) => {
                numberField.ref(e);
                numberInput.current = e as HTMLInputElement;
              }}
              label="Номер"
              placeholder="222333"
              error={!!errors.passport?.number}
            />
          </Group>

          <Group />

          <DateInput
            valueFormat="DD.MM.YYYY"
            label="Дата выдачи"
            placeholder="05.05.2005"
            value={watch('passport.issued_at')}
            onChange={(value) => setValue('passport.issued_at', value!)}
            error={!!errors.passport?.issued_at}
          />
        </SimpleGrid>

        <TextInput
          {...issuedByField}
          ref={(e) => {
            issuedByField.ref(e);
            issuedByInput.current = e as HTMLInputElement;
          }}
          label="Кем выдан"
          placeholder="Код или название подразделения"
          error={!!errors.passport?.issued_at}
        />

        <Text
          c="dimmed"
          size="sm"
        >
          Все товары доставляются из-за рубежа, и согласно требованиям таможенного законодательства
          Российской Федерации оформление посылки от вашего имени возможно только при наличии
          паспортной информации.
        </Text>

        <Checkbox
          {...register('personal_data_consent')}
          mt="md"
          label={
            <>
              Я даю согласие на обработку своих персональных данных в соответствии с{' '}
              <Link
                href="/docs/personal-data-processing-policy"
                target="_blank"
              >
                Политикой обработки персональных данных
              </Link>
            </>
          }
        />

        <Checkbox
          {...register('marketing_consent')}
          label="Я даю согласие на получение рекламных рассылок в виде e-mail, sms или в мессенджерах"
        />
      </Stack>

      <Stack>
        <Button
          tt="uppercase"
          size="lg"
          fz="sm"
          fw={400}
          radius={0}
          loading={isLoading}
          type="submit"
        >
          Сохранить
        </Button>

        <Button
          variant="transparent"
          color="gray"
          onClick={() => signOut?.()}
          rightSection={
            <IconLogout
              stroke={1}
              size={24}
            />
          }
        >
          Выйти из профиля
        </Button>
      </Stack>
    </Stack>
  );
};

export default Profile;
