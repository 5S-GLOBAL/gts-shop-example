import * as React from 'react';
import cx from 'clsx';

import classes from './Footer.module.css';
import { Box, Container, Group, rem, SimpleGrid, Stack, Text } from '@mantine/core';
import Logo from '../Logo';
import { IconMail, IconPhone } from '@tabler/icons-react';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Footer: React.FC<Props> = ({ className }) => {
  return (
    <Container
      className={cx(classes.root, className)}
      size="xl"
    >
      <Box
        className={classes.inner}
        py={{ base: rem(40), xs: rem(40), sm: rem(40), md: rem(80), lg: rem(80) }}
      >
        <SimpleGrid cols={{ xs: 1, sm: 2, md: 3, lg: 3 }}>
          <Stack gap="xl">
            <Logo />

            <Stack gap={4}>
              <Text c="dimmed">По всем вопросам</Text>

              <Group gap="xs">
                <IconMail />

                <Text
                  component="a"
                  fw={500}
                  href="mailto:test@example.org"
                >
                  test@example.org
                </Text>
              </Group>

              <Group gap="xs">
                <IconPhone />

                <Text
                  component="a"
                  fw={500}
                  href="tel:+79998887766"
                >
                  +7 (999) 888-77-66
                </Text>
              </Group>
            </Stack>
          </Stack>

          <Stack>
            <Text c="dimmed">Навигация</Text>

            <Stack gap="xs">
              <Text
                component={Link}
                href="/about-us"
              >
                О нас
              </Text>

              <Text
                component={Link}
                href="/c"
              >
                Новинки
              </Text>

              <Text
                component={Link}
                href="/c"
              >
                Каталог
              </Text>

              <Text
                component={Link}
                href="/b"
              >
                Бренды
              </Text>
            </Stack>
          </Stack>

          <Stack>
            <Text c="dimmed">Для покупателя</Text>

            <Stack gap="xs">
              <Text
                component={Link}
                href="/customer"
              >
                Личный кабинет
              </Text>

              <Text
                component={Link}
                href="/checkout"
              >
                Корзина
              </Text>

              <Text
                component={Link}
                href="/customer/wishlist"
              >
                Избранное
              </Text>
            </Stack>
          </Stack>
        </SimpleGrid>
      </Box>
    </Container>
  );
};

export default Footer;
