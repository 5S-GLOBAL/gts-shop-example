import * as React from 'react';
import cx from 'clsx';

import classes from './QRCode.module.css';
import { Button, CopyButton, Group, Stack, Text } from '@mantine/core';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { QRCode as QRCodeComponent } from 'react-qrcode-logo';
import { IconCopy, IconCopyCheck, IconHandClick } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  value: string;
}>;

const QRCode: React.FC<Props> = ({ value, className }) => {
  const url = `https://trezzy.ru/?affiliate_code=${value}`;

  return (
    <Stack
      className={cx(classes.root, className)}
      gap="xs"
    >
      {/* <Paper
        withBorder
        shadow="md"
        p="sm"
        radius="md"
      >
        <QRCodeComponent
          value={url}
          size={196}
          logoImage="/android-chrome-512x512.png"
          logoWidth={64}
          logoHeight={64}
          removeQrCodeBehindLogo
          eyeRadius={4}
          qrStyle="fluid"
        />
      </Paper> */}

      <Stack>
        <CopyButton
          value={url}
          timeout={2000}
        >
          {({ copied, copy }) => (
            <Button
              variant="light"
              mt="md"
              tt="uppercase"
              size="md"
              fz="xs"
              fw={400}
              radius={0}
              color={copied ? 'teal' : undefined}
              onClick={copy}
              fullWidth
              leftSection={copied ? <IconCopyCheck size={18} /> : <IconCopy size={18} />}
            >
              {copied ? 'Ссылка скопирована' : 'Копировать ссылку'}
            </Button>
          )}
        </CopyButton>

        <Group justify="center">
          <Text
            c="dimmed"
            ta="center"
          >
            Ваша уникальная ссылка
          </Text>

          <IconHandClick
            stroke={1.2}
            size={32}
          />
        </Group>

        {/* <Button
          component="a"
          href={`https://trezzy.ru/partners/${value}`}
          target="_blank"
          variant="transparent"
        >
          Моя страница
        </Button> */}
      </Stack>
    </Stack>
  );
};

export default QRCode;
