import { cookies } from 'next/headers';
import Search from '#components/Search';

import { brandService } from '#services/brandService';
import { categoryService } from '#services/categoryService';

export const dynamic = 'force-dynamic';

export default async function SearchPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const cookieStore = await cookies();

  let category;
  let meta;
  if (slug[0]) {
    const { meta: categoryMeta, data } = await categoryService(cookieStore.toString()).show(
      slug[0]
    );
    category = data;
    meta = categoryMeta;
  }

  let brand;
  if (slug[1]) {
    const { data } = await brandService(cookieStore.toString()).show(slug[1]);
    brand = data;
  }

  const title = [category?.name, brand?.name].filter((item) => !!item).join(' ');

  return (
    <Search
      title={title}
      brand={brand}
      category={category}
      breadcrumbs={meta?.breadcrumbs || []}
    />
  );
}
