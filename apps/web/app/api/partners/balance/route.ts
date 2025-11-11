import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { IPrice } from '#types';

const SERVICE = 'partners';

export interface IPartnersBalanceResponse {
  meta: object;
  data: {
    balance: IPrice;
    rewards: IPrice;
    payout: IPrice;
  };
}

export async function GET(req: NextRequest) {
  const cookiesStore = await cookies();

  const searchParams = req.nextUrl.searchParams;
  const payload = Object.fromEntries(searchParams);

  if (!cookiesStore.has('access_token')) {
    return NextResponse.json({ profile: null }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const accessToken = cookiesStore.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: 'partners_balance', payload }),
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
  return NextResponse.json<IPartnersBalanceResponse>(data);
}
