import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const SERVICE = 'auth';

const METHOD = 'sign_in_by_code';

export interface ISignInByCodeQuery {
  code: string;
  profile_id: string;
}

export interface ISignInByCodeResponse {
  meta: object;
  data: {
    profile_id: string;
    access_token: string;
    refresh_token: string;
    expire_at: string;
  };
}

export async function POST(req: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const payload = (await req.json()) as ISignInByCodeQuery;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: METHOD, payload }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const data = (await res.json()) as ISignInByCodeResponse;

  // Set HTTP-only cookies for SSR-friendly auth
  const cookiesStore = await cookies();

  cookiesStore.set('access_token', data.data.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });

  cookiesStore.set('refresh_token', data.data.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 31 * 24 * 60 * 60, // 31 days
  });

  return NextResponse.json<ISignInByCodeResponse>(data);
}
