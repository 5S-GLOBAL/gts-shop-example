import * as React from 'react';
import cx from 'clsx';

import classes from './Clear.module.css';
import { Button } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

import { useClearRefinements } from 'react-instantsearch';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Clear: React.FC<Props> = ({ className }) => {
  const { refine, canRefine } = useClearRefinements({
    includedAttributes: ['brand.name'],
  });

  if (!canRefine) {
    return null;
  }

  return (
    <Button
      className={cx(classes.root, className)}
      variant="white"
      rightSection={
        <IconX
          stroke={1.5}
          size={18}
        />
      }
      onClick={refine}
    >
      Очистить фильтры
    </Button>
  );
};

export default Clear;
