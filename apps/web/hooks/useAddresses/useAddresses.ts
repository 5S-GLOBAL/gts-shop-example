import * as React from 'react';
import { IAddress } from '#types';

import { addressService } from '#services/addressService';

export interface IAddressOption {
  value: string;
  label: string;
  description: string;
}

export function useAddresses() {
  const [isLoading, setIsLoading] = React.useState<boolean>();
  const [items, setItems] = React.useState<IAddress[]>([]);

  const options: IAddressOption[] = React.useMemo(() => {
    return items.map((item) => ({
      value: item.id,
      label: [item.street, item.building].join(', '),
      description: item.location,
    }));
  }, [items]);

  const doFetch = async () => {
    setIsLoading(true);

    try {
      const response = await addressService().list();
      setItems(response.data);
    } finally {
      setIsLoading(false);
    }
  };

  const create = async (values: Omit<IAddress, 'id'>) => {
    setIsLoading(true);

    try {
      await addressService().create(values);
      await doFetch();
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    doFetch();
  }, []);

  return { isLoading, items, options, create, doFetch };
}
