'use server';

import { cookies } from 'next/headers';
import { productService } from '#services/productService';

export async function getActivePricesPolicy() {
  const cookieStore = await cookies();

  const { data } = await productService(cookieStore.toString()).pricesPolicy();

  return data;
}
