import * as React from 'react';
import cx from 'clsx';
import useExpiredAt from '#lib/useExpiredAt';
import { useTimer } from 'use-timer';

import classes from './VerifyCode.module.css';
import { Button, Group, PinInput, rem, Stack, Text } from '@mantine/core';
import { useInputState } from '@mantine/hooks';

import { IAuthenticationCodeVerify } from '../utils';
import { ISignInByCodeQuery } from '#app/api/auth/sign_in_by_code/route';
import { IRequestCodeQuery } from '#app/api/auth/request_code/route';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  timeout?: number;
  state: IAuthenticationCodeVerify;
  onVefiryCode: (values: ISignInByCodeQuery) => Promise<void>;
  onRequestCode: (values: IRequestCodeQuery) => Promise<void>;
  onReset: () => void;
}>;

const VerifyCode: React.FC<Props> = ({
  state,
  onVefiryCode,
  onRequestCode,
  onReset,
  timeout = 120,
  className,
}) => {
  const { request_code, request_code_expires, profile_id } = state;

  const [value, setValue] = useInputState('');
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const { time, status, start } = useTimer({
    autostart: true,
    endTime: 0,
    initialTime: timeout,
    timerType: 'DECREMENTAL',
  });

  const handleSignIn = async (code: string) => {
    try {
      setIsLoading(true);
      await onVefiryCode({ profile_id, code });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    handleSignIn(value);
  };

  const handleComplete = (value: string) => {
    handleSignIn(value);
  };

  const { value: left } = useExpiredAt(request_code_expires, () => {
    handleCancel();
  });

  const handleRepeat = async () => {
    await onRequestCode(request_code);
    start();
  };

  const handleCancel = () => {
    onReset();
  };

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xl"
      align="center"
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
          Код верификации
        </Text>

        <Text
          c="dimmed"
          size="sm"
          inline
        >
          Введите код отправленный на <b>{request_code.address}</b>
        </Text>

        <Text
          c="red"
          size="sm"
          ta="center"
          mt="md"
        >
          Срок действия токена истекает через <b>{left}</b>
          <br />
          Пожалуйста, введите его до истечения времени.
        </Text>
      </Stack>

      <Stack
        className={classes.fields}
        gap="lg"
      >
        <PinInput
          type="number"
          length={6}
          size="xl"
          gap="xs"
          radius={8}
          autoFocus
          onChange={setValue}
          onComplete={handleComplete}
        />

        <Group
          wrap="nowrap"
          gap="xs"
        >
          <Button
            tt="uppercase"
            size="lg"
            fz="sm"
            fw={400}
            variant="light"
            style={{ flexShrink: 0 }}
            onClick={handleCancel}
          >
            Назад
          </Button>

          <Button
            tt="uppercase"
            size="lg"
            fz="sm"
            fw={400}
            fullWidth
            radius={0}
            loading={isLoading}
            onClick={handleSubmit}
          >
            Войти
          </Button>
        </Group>

        <Group
          grow
          justify="space-between"
        >
          {status === 'RUNNING' && (
            <Button
              color="gray"
              variant="transparent"
            >
              Повторить отправку через {time} сек
            </Button>
          )}

          {status === 'STOPPED' && (
            <Button
              variant="transparent"
              onClick={handleRepeat}
            >
              Отправить код повторно
            </Button>
          )}
        </Group>
      </Stack>
    </Stack>
  );
};

export default VerifyCode;
