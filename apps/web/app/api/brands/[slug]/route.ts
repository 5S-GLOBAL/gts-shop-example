import { IBrand } from '#types';
import { NextRequest, NextResponse } from 'next/server';

const SERVICE = 'brands';

const METHOD = 'brands_show';

export type IBreadcrumbs = {
  parent_tag: string | null;
  tag: string;
  name: string;
  title: string;
  depth: number;
};

export interface IBrandResponse {
  meta: {
    type: 'brands';
    breadcrumbs: IBreadcrumbs[];
  };
  data: IBrand;
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';
  const { slug } = await params;

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({
      service: SERVICE,
      method: METHOD,
      payload: { tag: slug },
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
  return NextResponse.json<IBrandResponse>(data);
}
