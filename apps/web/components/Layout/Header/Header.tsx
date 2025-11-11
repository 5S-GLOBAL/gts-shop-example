'use client';

import * as React from 'react';
import cx from 'clsx';

import { IProfile } from '#types';
import { useAuth } from '#providers/AuthProvider';

import classes from './Header.module.css';
import { Burger, Container, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

import Logo from '../Logo';
import Login from '../Login';
import Cart from '../Cart';
import Links from '../Links';
import Menu from '../Menu';
import Favorites from '../Favorites';
import Search from '../Search';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile | null;
}>;

const Header: React.FC<Props> = ({ className }) => {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { profile } = useAuth();

  return (
    <Container
      className={cx(classes.root, className)}
      component="header"
      size="xl"
    >
      <Group
        className={classes.inner}
        justify="space-between"
        align="center"
        wrap="nowrap"
      >
        <Group
          gap="xs"
          wrap="nowrap"
          hiddenFrom="sm"
        >
          <Burger
            opened={opened}
            onClick={toggle}
          />

          <Search />
        </Group>

        <Links />

        <Logo />

        <Group
          gap="xs"
          wrap="nowrap"
        >
          <Favorites />
          <Login profile={profile} />
          <Cart />
        </Group>
      </Group>

      <Menu
        opened={opened}
        onClose={close}
      />
    </Container>
  );
};

export default Header;
