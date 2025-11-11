import * as React from 'react';
import cx from 'clsx';

import classes from './ProfileForm.module.css';
import { Button, Checkbox, Group, Radio, rem, Stack, Text, TextInput } from '@mantine/core';
import { IconMail, IconPhone } from '@tabler/icons-react';
import Link from 'next/link';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { IProfileValues, profileSchema } from './ProfileForm.schema';
import AvatarField from '../Fields/AvatarField';
import { userService } from '#services/userService';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  values: IProfileValues;
  onSuccess: () => void;
}>;

const ProfileForm: React.FC<Props> = ({ values, onSuccess, className }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<IProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: values,
  });

  const onSubmit = async (values: IProfileValues) => {
    setIsLoading(true);

    try {
      await userService().profileUpdate(values);
      onSuccess();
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
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(onSubmit, onError)();
      }}
    >
      <Text
        inline
        size={rem(24)}
      >
        Мой профиль
      </Text>

      <Stack>
        <AvatarField
          value={watch('avatar')}
          onChange={(value: string) => setValue('avatar', value)}
        />
      </Stack>

      <Stack gap="xs">
        <Text size="lg">Личная информация</Text>

        <TextInput
          {...register('last_name')}
          label="Ваша фамилия"
          placeholder="Фамилия"
          required
          error={!!errors['last_name']}
        />

        <TextInput
          {...register('first_name')}
          label="Ваше имя"
          placeholder="Имя"
          required
          error={!!errors['first_name']}
        />

        <TextInput
          {...register('middle_name')}
          label="Ваше отчество"
          placeholder="Отчество"
          error={!!errors['middle_name']}
        />

        <Radio.Group>
          <Group mt="xs">
            <Radio
              {...register('gender')}
              value="male"
              label="Мужчина"
            />

            <Radio
              {...register('gender')}
              value="female"
              label="Женщина"
            />
          </Group>
        </Radio.Group>
      </Stack>

      <Stack gap="xs">
        <Text size="lg">Контакты</Text>

        <TextInput
          {...register('phone')}
          label="Телефон"
          placeholder="Телефон"
          required
          disabled
          leftSection={
            <IconPhone
              size={18}
              stroke={1}
            />
          }
        />

        <TextInput
          {...register('email')}
          label="E-mail"
          placeholder="user@example.org"
          required
          leftSection={
            <IconMail
              size={18}
              stroke={1}
            />
          }
          error={!!errors['email']}
        />
      </Stack>

      <Stack gap="xs">
        <Checkbox
          {...register('personal_data_consent')}
          error={!!errors['personal_data_consent']}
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
          error={!!errors['marketing_consent']}
          label="Я даю согласие на получение рекламных рассылок в виде e-mail, sms или в мессенджерах"
        />
      </Stack>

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
    </Stack>
  );
};

export default ProfileForm;
