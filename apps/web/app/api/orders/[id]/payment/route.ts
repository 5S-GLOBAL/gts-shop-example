import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { IOrderResponse } from '../../route';

const SERVICE = 'orders';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const cookiesStore = await cookies();
  const { id } = await params;

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'payments_create', payload: { id } }),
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
  return NextResponse.json<IOrderResponse>(data);
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const cookiesStore = await cookies();
  const { id } = await params;

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'payments_status', payload: { id } }),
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
  return NextResponse.json<IOrderResponse>(data);
}
