'use client';

import * as React from 'react';
import cx from 'clsx';
import { useAuth } from '#providers/AuthProvider/index.ts';

import { redirect } from 'next/navigation';
import { IProfile } from '#types';

import classes from './Login.module.css';
import { ActionIcon } from '@mantine/core';
import { IconUserCircle } from '@tabler/icons-react';

import SignIn from '../../SignIn';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile | null;
}>;

const Login: React.FC<Props> = ({ className }) => {
  const { profile, opened, open, close } = useAuth();

  const handleClick = () => {
    if (profile) {
      redirect('/customer');
    } else {
      open();
    }
  };

  return (
    <>
      <ActionIcon
        className={cx(classes.root, className)}
        variant="transparent"
        size={54}
        visibleFrom="sm"
        onClick={handleClick}
      >
        <IconUserCircle
          stroke={1.2}
          size={32}
        />
      </ActionIcon>

      {opened && (
        <SignIn
          opened={opened}
          onClose={close}
        />
      )}
    </>
  );
};

export default Login;
