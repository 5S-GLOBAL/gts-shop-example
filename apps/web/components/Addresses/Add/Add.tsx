import * as React from 'react';
import cx from 'clsx';

import { AnyData, createSuggestions, Suggestion } from '@dadata/suggestions';
import '@dadata/suggestions/styles';

import classes from './Add.module.css';
import { Text, Stack, TextInput, SimpleGrid, Button } from '@mantine/core';

import { IAddress } from '#types';
import { addressSchema, IAddressValues } from '#forms/Address';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onSuccess: (values: Omit<IAddress, 'id'>) => Promise<void>;
  onCancel: () => void;
}>;

const Add: React.FC<Props> = ({ onSuccess, onCancel, className }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<IAddressValues>({
    resolver: zodResolver(addressSchema),
  });

  const token = process.env.NEXT_PUBLIC_DADATA_TOKEN!;
  const type = 'address';

  const regionField = register('region');
  const cityField = register('city');
  const streetField = register('street');
  const buildingField = register('building');
  const apartmentField = register('apartment');

  const regionInput = React.useRef<HTMLInputElement>(null);
  const cityInput = React.useRef<HTMLInputElement>(null);
  const streetInput = React.useRef<HTMLInputElement>(null);
  const buildingInput = React.useRef<HTMLInputElement>(null);

  const handleSuggest = React.useCallback(
    (suggestion: Suggestion<AnyData>) => {
      const zip_code = suggestion.data.postal_code as string;
      const location = suggestion.unrestricted_value;

      setValue('zip_code', zip_code);
      setValue('location', location);
    },
    [setValue]
  );

  React.useEffect(() => {
    if (
      !regionInput.current ||
      !cityInput.current ||
      !streetInput.current ||
      !buildingInput.current
    ) {
      return;
    }

    const regionSuggestions = createSuggestions(regionInput.current, {
      token,
      type,
      hint: false,
      minChars: 3,
      onSelect: handleSuggest,
      params: { from_bound: { value: 'region' }, to_bound: { value: 'area' } },
    });

    const citySuggestions = createSuggestions(
      cityInput.current,
      {
        token,
        type,
        hint: false,
        minChars: 3,
        onSelect: handleSuggest,
        params: { from_bound: { value: 'city' }, to_bound: { value: 'settlement' } },
      },
      regionSuggestions
    );

    const streetSuggestions = createSuggestions(
      streetInput.current,
      {
        token,
        type,
        hint: false,
        minChars: 3,
        onSelect: handleSuggest,
        params: { from_bound: { value: 'street' }, to_bound: { value: 'street' } },
      },
      citySuggestions
    );

    createSuggestions(
      buildingInput.current,
      {
        token,
        type,
        hint: false,
        noSuggestionsHint: false,
        onSelect: handleSuggest,
        params: { from_bound: { value: 'house' }, to_bound: { value: 'house' } },
      },
      streetSuggestions
    );
  }, [handleSuggest, token]);

  const onSubmit = async (values: IAddressValues) => {
    setIsLoading(true);

    try {
      await onSuccess(values);
    } finally {
      setIsLoading(false);
    }
  };

  const onError = (errors: unknown) => {
    console.log('errors: ', errors);
  };

  return (
    <Stack
      className={cx(classes.root, className)}
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <Text
        tt="uppercase"
        fw={500}
      >
        Новый адрес
      </Text>

      <TextInput
        {...regionField}
        label="Регион или район"
        placeholder="Нижегородская область"
        ref={(e) => {
          regionField.ref(e);
          regionInput.current = e as HTMLInputElement;
        }}
        error={!!errors['region']}
      />

      <TextInput
        {...cityField}
        label="Город или населенный пункт"
        placeholder="Нижний Новгород"
        ref={(e) => {
          cityField.ref(e);
          cityInput.current = e as HTMLInputElement;
        }}
        error={!!errors['city']}
      />

      <TextInput
        {...streetField}
        label="Улица"
        placeholder="Максима Горького"
        ref={(e) => {
          streetField.ref(e);
          streetInput.current = e as HTMLInputElement;
        }}
        error={!!errors['street']}
      />

      <SimpleGrid cols={2}>
        <TextInput
          {...buildingField}
          name="building"
          label="Дом"
          placeholder="10"
          ref={(e) => {
            buildingField.ref(e);
            buildingInput.current = e as HTMLInputElement;
          }}
          error={!!errors['building']}
        />

        <TextInput
          {...apartmentField}
          name="apartment"
          label="Квартира или офис"
          placeholder="199"
        />
      </SimpleGrid>

      <Stack gap="xs">
        <Button
          mt="md"
          tt="uppercase"
          size="md"
          fz="xs"
          fw={400}
          radius={0}
          loading={isLoading}
          onClick={() => {
            handleSubmit(onSubmit, onError)();
          }}
        >
          Добавить адрес
        </Button>

        <Button
          variant="transparent"
          c="gray"
          onClick={onCancel}
        >
          Отмена
        </Button>
      </Stack>
    </Stack>
  );
};

export default Add;
