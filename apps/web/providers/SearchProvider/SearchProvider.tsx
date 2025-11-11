'use client';

import * as React from 'react';

import { IProfile } from '#types';
import { createInstantSearchNextInstance, InstantSearchNext } from 'react-instantsearch-nextjs';
import { Configure, useStats } from 'react-instantsearch';

import TypesenseInstantsearchAdapter from 'typesense-instantsearch-adapter';
import { adapter, PRODUCTS_COLLECTION } from './utils/typesense';

const searchInstance = createInstantSearchNextInstance();

export interface ISearchProviderContext {
  adapter: TypesenseInstantsearchAdapter;
  index: string;
}

export const SearchContext = React.createContext<ISearchProviderContext>({
  adapter,
  index: PRODUCTS_COLLECTION,
});

export type Props = {
  children: React.ReactNode;
  profile?: IProfile | null;
};

export const SearchProvider: React.FC<Props> = ({ children }) => {
  return (
    <SearchContext.Provider value={{ adapter, index: PRODUCTS_COLLECTION }}>
      <InstantSearchNext
        searchClient={adapter.searchClient}
        indexName={PRODUCTS_COLLECTION}
        instance={searchInstance}
        future={{ preserveSharedStateOnUnmount: true }}
      >
        <Configure
          analytics={false}
          filters="in_stock:=true"
          hitsPerPage={48}
        />

        {children}
      </InstantSearchNext>
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = React.useContext(SearchContext);

  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }

  // const { adapter } = context;
  // const client = adapter.typesenseClient.collections<object>(PRODUCTS_COLLECTION);
  const { nbHits } = useStats();

  return { ...context, total: nbHits };
};
