import TypesenseInstantSearchAdapter from 'typesense-instantsearch-adapter';

export const PRODUCTS_COLLECTION = 'products';

export const adapter = new TypesenseInstantSearchAdapter({
  server: {
    apiKey: process.env.NEXT_PUBLIC_TYPESENSE_KEY!,
    nodes: [
      {
        host: process.env.NEXT_PUBLIC_TYPESENSE_HOST!,
        port: Number(process.env.NEXT_PUBLIC_TYPESENSE_PORT!),
        protocol: process.env.NEXT_PUBLIC_TYPESENSE_SCHEME!,
      },
    ],
    numRetries: 8,
    connectionTimeoutSeconds: 1,
    // cacheSearchResultsForSeconds: 0,
  },
  additionalSearchParameters: {
    query_by: 'brand.name,categories',
    sort_by: 'updated_at:desc',
  },
});

export const createClient = (): TypesenseInstantSearchAdapter => {
  const adapter = new TypesenseInstantSearchAdapter({
    server: {
      apiKey: process.env.NEXT_PUBLIC_TYPESENSE_KEY!,
      nodes: [
        {
          host: process.env.NEXT_PUBLIC_TYPESENSE_HOST!,
          port: Number(process.env.NEXT_PUBLIC_TYPESENSE_PORT!),
          protocol: process.env.NEXT_PUBLIC_TYPESENSE_SCHEME!,
        },
      ],
      numRetries: 8,
      connectionTimeoutSeconds: 1,
    },
    additionalSearchParameters: {
      query_by: 'brand.name,categories',
      sort_by: 'updated_at:desc',
    },
  });

  return adapter;
};
