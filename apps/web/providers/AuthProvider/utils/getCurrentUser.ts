'use server';

import { cookies } from 'next/headers';
import { IProfile } from '#types';
import { userService } from '#services/userService';

export async function getCurrentUser() {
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

  return profile;
}
