import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const SERVICE = 'partners';

export interface IPartnerResponse {
  inn: string;
  kpp: string;
  full_name: string;
  short_name: string;
  address_unstructured: string;
}

export interface IPartnerCreateQuery {
  inn: string;
}

export async function POST(req: NextRequest) {
  const cookiesStore = await cookies();
  const payload = (await req.json()) as IPartnerCreateQuery;

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'partners_create', payload }),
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
  return NextResponse.json<IPartnerResponse>(data);
}
