'use client';

import * as React from 'react';
import cx from 'clsx';

import { useMask } from '@react-input/mask';

import classes from './PhoneField.module.css';
import { TextInput, TextInputProps } from '@mantine/core';
import { IconPhone } from '@tabler/icons-react';
import { FieldValues, Path, UseFormRegister } from 'react-hook-form';

type Props<T extends FieldValues> = React.PropsWithChildren<
  {
    className?: string | undefined;
    register: UseFormRegister<T>;
    name: Path<T>;
  } & TextInputProps
>;

function PhoneField<T extends FieldValues>({ name, register, className, ...props }: Props<T>) {
  const inputRef = useMask({
    mask: '+7 (___) ___-__-__',
    replacement: { _: /\d/ },
    showMask: true,
  });

  const { ref, ...rest } = register(name);

  return (
    <TextInput
      className={cx(classes.root, className)}
      ref={(e) => {
        ref(e);
        inputRef.current = e as HTMLInputElement;
      }}
      size="md"
      w="100%"
      leftSection={
        <IconPhone
          stroke={1}
          size={20}
        />
      }
      {...props}
      {...rest}
    />
  );
}

export default PhoneField;
