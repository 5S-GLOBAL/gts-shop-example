import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const SERVICE = 'auth';

const METHOD = 'request_code';

export interface IRequestCodeQuery {
  channel: 'phone' | 'email';
  address: string;
  affiliate_code?: string;
}

export interface IRequestCodeResponse {
  meta: {
    expires: string;
  };
  data: {
    channel: 'email' | 'phone';
    address: string;
    profile_id: string;
  };
}

export async function POST(req: NextRequest) {
  const cookiesStore = await cookies();
  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const payload = (await req.json()) as IRequestCodeQuery;
  const affiliate_code = cookiesStore.get('affiliate_code')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({
      service: SERVICE,
      method: METHOD,
      payload: { ...payload, affiliate_code },
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const data = await res.json();

  return NextResponse.json<IRequestCodeResponse>(data);
}
