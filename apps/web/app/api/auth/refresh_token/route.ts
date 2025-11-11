import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const SERVICE = 'auth';

const METHOD = 'refresh';

export interface ISignInByCodeResponse {
  meta: object;
  data: {
    profile_id: string;
    access_token: string;
    refresh_token: string;
    expire_at: string;
  };
}

export async function POST() {
  const cookiesStore = await cookies();
  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';

  const access_token = cookiesStore.get('access_token')?.value;
  const refresh_token = cookiesStore.get('refresh_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({
      service: SERVICE,
      method: METHOD,
      payload: { access_token, refresh_token },
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const data = (await res.json()) as ISignInByCodeResponse;
  const response = NextResponse.json<ISignInByCodeResponse>(data);

  // Set HTTP-only cookies for SSR-friendly auth
  response.cookies.set('access_token', data.data.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });

  response.cookies.set('refresh_token', data.data.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 31 * 24 * 60 * 60, // 31 days
  });

  return response;
}
