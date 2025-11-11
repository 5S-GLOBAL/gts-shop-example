import * as React from 'react';
import Main from '#components/Main';
import { productService } from '#services/productService';
import { cookies } from 'next/headers';

export default async function Home() {
  const cookieStore = await cookies();
  const { data } = await productService(cookieStore.toString()).hits();

  return <Main hits={data} />;
}
