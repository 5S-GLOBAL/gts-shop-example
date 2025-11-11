import { cookies } from 'next/headers';
import Search from '#components/Search';
import { categoryService } from '#services/categoryService';

export const dynamic = 'force-dynamic';

export default async function SearchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const { meta, data } = await categoryService(cookieStore.toString()).show(slug);

  return (
    <Search
      title={data.title}
      category={data}
      breadcrumbs={meta.breadcrumbs}
    />
  );
}
