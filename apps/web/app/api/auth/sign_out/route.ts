import { NextRequest, NextResponse } from 'next/server';

const SERVICE = 'auth';

const METHOD = 'sign_out';

export async function DELETE(req: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const access_token = req.cookies.get('access_token')?.value;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: METHOD, payload: { access_token } }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const response = NextResponse.json(null);

  response.cookies.delete('access_token');
  response.cookies.delete('refresh_token');

  return response;
}
