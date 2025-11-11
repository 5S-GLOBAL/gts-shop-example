import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

import { ICheckoutValues } from '#forms/Checkout';
import { IOrder, IPrice } from '#types';

const SERVICE = 'orders';

export interface IOrderQuery extends ICheckoutValues {
  items: {
    quantity: number;
    variant_id: string;
    product_id: string;
    price: IPrice;
  }[];
}

export interface IOrderResponse {
  meta: object;
  data: IOrder;
}

export interface IOrdersResponse {
  meta: object;
  data: IOrder[];
}

export async function POST(req: NextRequest) {
  const cookiesStore = await cookies();
  const payload = (await req.json()) as IOrderQuery;

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'orders_create', payload }),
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

export async function GET() {
  const cookiesStore = await cookies();

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'orders_list' }),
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
  return NextResponse.json<IOrdersResponse>(data);
}
