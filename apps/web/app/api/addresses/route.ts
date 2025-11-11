import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { IAddress } from '#types';

const SERVICE = 'addresses';

export interface IAddressesResponse {
  meta: object;
  data: IAddress[];
}

export interface IAddressResponse {
  meta: object;
  data: IAddress;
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
    body: JSON.stringify({ service: SERVICE, method: 'addresses_list', payload: {} }),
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
  return NextResponse.json<IAddressesResponse>(data);
}

export async function POST(req: NextRequest) {
  const cookiesStore = await cookies();
  const payload = (await req.json()) as Omit<IAddress, 'id'>;

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'addresses_create', payload }),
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
  return NextResponse.json<IAddressResponse>(data);
}
