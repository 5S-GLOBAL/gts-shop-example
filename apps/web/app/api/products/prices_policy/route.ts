import { NextResponse } from 'next/server';

const SERVICE = 'products';

const METHOD = 'prices_policy_show';

export type IPricesRuleValue = {
  numeric: number | null;
  ratio: number | null;
};

export type IPricesPolicy = {
  id: string;
  active: boolean;
  rules: {
    from_amount: number;
    to_amount: number;
    markup: IPricesRuleValue;
    warehouse: IPricesRuleValue;
    delivery: IPricesRuleValue;
    insurance: IPricesRuleValue;
    exchange: IPricesRuleValue;
    acquiring: IPricesRuleValue;
    other: IPricesRuleValue;
  }[];
  exchange_rates: {
    bank: string;
    updated_at: string;
    rates: Record<string, number>;
  };
};

export interface IPricesPolicyResponse {
  meta: object;
  data: IPricesPolicy;
}

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_CORE_RPC_API || 'http://localhost:3000';

  const res = await fetch(baseUrl, {
    method: 'POST',
    body: JSON.stringify({ service: SERVICE, method: METHOD }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const message = await res.json();
    return new Response(JSON.stringify(message), { status: res.status });
  }

  const data = (await res.json()) as IPricesPolicyResponse;
  const response = NextResponse.json<IPricesPolicyResponse>(data);

  return response;
}
