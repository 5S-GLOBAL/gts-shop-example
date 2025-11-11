import * as React from 'react';
import cx from 'clsx';
import { nanoid } from 'nanoid';

import classes from './AvatarField.module.css';
import { Avatar, Button, Stack } from '@mantine/core';

import { createAvatar } from '@dicebear/core';
import { lorelei } from '@dicebear/collection';
import { IconRefresh } from '@tabler/icons-react';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  value: string | undefined;
  onChange: (value: string) => void;
  size?: number;
}>;

function AvatarField({ value, onChange, size = 128, className }: Props) {
  const handleChange = React.useCallback(() => {
    const newValue = createAvatar(lorelei, {
      size: size * 2,
      seed: nanoid(),
    }).toDataUri();

    onChange(newValue);
  }, [onChange, size]);

  React.useEffect(() => {
    if (value) return;

    handleChange();
  }, [handleChange, value]);

  return (
    <Stack
      className={cx(classes.root, className)}
      align="flex-start"
      gap={0}
    >
      <Avatar
        src={value}
        size={size}
      />

      <Button
        onClick={handleChange}
        size="sm"
        variant="white"
        leftSection={
          <IconRefresh
            size={18}
            stroke={1}
          />
        }
      >
        Обновить
      </Button>
    </Stack>
  );
}

export default AvatarField;
