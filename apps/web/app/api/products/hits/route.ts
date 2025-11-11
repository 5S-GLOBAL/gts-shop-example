import { IProductHit } from '#providers/SearchProvider';
import { NextResponse } from 'next/server';

import ItemsData from './response.json';

export interface IProductHitsResponse {
  meta: object;
  data: IProductHit[];
}

export async function GET() {
  const data = {
    meta: {},
    data: ItemsData as unknown as IProductHit[],
  };

  return NextResponse.json<IProductHitsResponse>(data);
}
