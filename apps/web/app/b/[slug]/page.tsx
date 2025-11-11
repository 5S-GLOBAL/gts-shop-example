import { cookies } from 'next/headers';
import Search from '#components/Search';
import { brandService } from '#services/brandService';

export const dynamic = 'force-dynamic';

export default async function SearchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const { meta, data } = await brandService(cookieStore.toString()).show(slug);

  return (
    <Search
      title={data.name}
      brand={data}
      breadcrumbs={meta.breadcrumbs}
    />
  );
}
