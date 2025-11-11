// services/userService.ts
import { apiFetch } from '#lib/apiClient';

import { IProfileResponse } from '#app/api/auth/me/route';
import { IProfile } from '#types';
import { IRequestCodeQuery, IRequestCodeResponse } from '#app/api/auth/request_code/route';
import { ISignInByCodeQuery, ISignInByCodeResponse } from '#app/api/auth/sign_in_by_code/route';

export const userService = (cookies?: string) => ({
  profile: async () => {
    return apiFetch<IProfileResponse>(
      '/api/auth/me',
      {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  profileUpdate: async (query: Partial<IProfile>) => {
    return apiFetch<IProfileResponse>(
      '/api/auth/me',
      {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  requestCode: async (query: IRequestCodeQuery): Promise<IRequestCodeResponse> => {
    return apiFetch<IRequestCodeResponse>(
      '/api/auth/request_code',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  signInByCode: async (query: ISignInByCodeQuery): Promise<ISignInByCodeResponse> => {
    return apiFetch<ISignInByCodeResponse>(
      '/api/auth/sign_in_by_code',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  refreshToken: async () => {
    return apiFetch<void>(
      '/api/auth/refresh_token',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  signOut: async () => {
    return apiFetch<void>(
      '/api/auth/sign_out',
      {
        method: 'DELETE',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },
});
