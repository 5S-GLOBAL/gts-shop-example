'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useDisclosure } from '@mantine/hooks';

import { IProfile } from '#types';
import { ISignInByCodeQuery, ISignInByCodeResponse } from '#app/api/auth/sign_in_by_code/route';
import { userService } from '#services/userService';

export interface IAuthContext {
  profile: IProfile | null;
  signIn: ((query: ISignInByCodeQuery) => Promise<ISignInByCodeResponse>) | null;
  signOut: (() => Promise<void>) | null;
  doFetch: (() => Promise<IProfile>) | null;
  update: ((query: Partial<IProfile>) => Promise<IProfile>) | null;
  opened: boolean;
  open: () => void;
  close: () => void;
  successUrl: string;
  setSuccessUrl: (href: string) => void;
}

export type Props = {
  children: React.ReactNode;
  profile: IProfile | null;
};

const AuthContext = React.createContext<IAuthContext>({
  profile: null,
  signIn: null,
  signOut: null,
  doFetch: null,
  update: null,
  opened: false,
  open: () => {},
  close: () => {},
  successUrl: '/',
  setSuccessUrl: () => {},
});

export function useAuth() {
  return React.useContext(AuthContext);
}

export function AuthProvider({ profile: initialProfile, children }: Props) {
  const [successUrl, setSuccessUrl] = React.useState<string>('/');
  const [opened, { open, close }] = useDisclosure(false);
  const [profile, setProfile] = React.useState(initialProfile);
  const router = useRouter();
  const [, startTransition] = React.useTransition();

  const signIn = async (query: ISignInByCodeQuery) => {
    const response = await userService().signInByCode(query);
    await doFetch();

    startTransition(() => {
      router.refresh();
      router.push(successUrl);
    });

    return response;
  };

  const signOut = async () => {
    await userService().signOut();

    setProfile(null);

    startTransition(() => {
      router.refresh();
    });
  };

  const update = async (values: Partial<IProfile>) => {
    const { data } = await userService().profileUpdate(values);
    setProfile(data);

    return data;
  };

  const doFetch = async () => {
    const { data } = await userService().profile();
    setProfile(data);

    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        profile,
        update,
        signIn,
        signOut,
        doFetch,
        opened,
        open,
        close,
        successUrl,
        setSuccessUrl,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
