import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { IProfile } from '#types';

const SERVICE = 'auth';

export interface IProfileResponse {
  meta: object;
  data: IProfile;
}

export async function GET() {
  const cookiesStore = await cookies();

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'profile_show' }),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json<IProfileResponse>(data);
}

export async function PUT(req: NextRequest) {
  const cookiesStore = await cookies();
  const payload = (await req.json()) as Partial<IProfile>;

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'profile_update', payload }),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json<IProfileResponse>(data);
}
