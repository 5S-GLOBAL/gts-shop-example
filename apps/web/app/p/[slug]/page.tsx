import { productService } from '#services/productService.ts';
import { cookies } from 'next/headers';

import Product from '#components/Product';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const { meta, data } = await productService(cookieStore.toString()).show(slug);

  return (
    <Product
      product={data}
      breadcrumbs={meta.breadcrumbs}
    />
  );
}
