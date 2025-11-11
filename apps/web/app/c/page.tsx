import Search from '#components/Search';
// import { adapter } from '#providers/SearchProvider/utils/typesense.ts';

export const dynamic = 'force-dynamic';

export default async function SearchPage() {
  // adapter.clearCache();

  return (
    <Search
      title="Каталог"
      breadcrumbs={[]}
    />
  );
}
