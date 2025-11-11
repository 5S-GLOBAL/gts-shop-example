import React from 'react';
import { cookies } from 'next/headers';

import { IProfile } from '#types';
import { userService } from '#services/userService';

interface ProfileProviderProps {
  children: (profile: IProfile | null) => React.ReactNode;
}

export default async function ProfileProvider({ children }: ProfileProviderProps) {
  // Read cookies on the server
  const cookieStore = await cookies();
  let profile: IProfile | null = null;

  if (cookieStore.has('access_token')) {
    try {
      const { data } = await userService(cookieStore.toString()).profile();
      profile = data;
    } catch {
      profile = null;
    }
  }

  return <>{children(profile)}</>;
}
