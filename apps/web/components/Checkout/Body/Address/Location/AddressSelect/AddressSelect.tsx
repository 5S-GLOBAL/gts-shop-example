import * as React from 'react';

import classes from './AddressSelect.module.css';
import { Combobox, Input, InputBase, Stack, Text, useCombobox } from '@mantine/core';

import { IAddress } from '#types';
import { useAddresses } from '#hooks/useAddresses';

type Props = React.PropsWithChildren<{
  ref?: React.ForwardedRef<HTMLButtonElement>;
  className?: string | undefined;
  value: string | null;
  onChange: (value: string) => void;
}>;

function SelectOption({ street, building, location }: IAddress) {
  return (
    <Stack gap={6}>
      <Text
        fw={500}
        inline
        size="sm"
      >
        {[street, building].join(', ')}
      </Text>

      <Text
        fz="sm"
        c="dimmed"
        lh={1.2}
      >
        {location}
      </Text>
    </Stack>
  );
}

const AddressSelect: React.FC<Props> = ({ value, onChange, ref }) => {
  const { items, isLoading } = useAddresses();

  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const selectedOption = items.find((item) => item.id === value);

  const handleChange = React.useCallback(
    (value: string) => {
      onChange(value);

      combobox.closeDropdown();
    },
    [combobox, onChange]
  );

  React.useEffect(() => {
    if (value || items.length === 0) {
      return;
    }

    handleChange(items[0]!.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  if (items.length === 0 && !isLoading) {
    return <Text c="dimmed">У Вас еще нет адресов для доставки</Text>;
  }

  return (
    <Combobox
      store={combobox}
      withinPortal={false}
      onOptionSubmit={handleChange}
    >
      <Combobox.Target>
        <InputBase
          ref={ref}
          className={classes.root}
          component="button"
          type="button"
          pointer
          rightSection={<Combobox.Chevron />}
          onClick={() => combobox.toggleDropdown()}
          rightSectionPointerEvents="none"
          multiline
        >
          {selectedOption ? (
            <SelectOption {...selectedOption} />
          ) : (
            <Input.Placeholder>Выберите адрес или добавьте новый</Input.Placeholder>
          )}
        </InputBase>
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>
          {items.map((item) => (
            <Combobox.Option
              value={item.id}
              key={item.id}
            >
              <SelectOption {...item} />
            </Combobox.Option>
          ))}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default AddressSelect;
