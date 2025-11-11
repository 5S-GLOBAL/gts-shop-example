import * as React from 'react';
import cx from 'clsx';

import classes from './Form.module.css';
import { ActionIcon, Box, Group } from '@mantine/core';
import { IconX } from '@tabler/icons-react';

import { IProfile } from '#types';
import ProfileForm from '#components/ProfileForm';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile;
  onSuccess: () => void;
  onClose: () => void;
}>;

const Form: React.FC<Props> = ({ profile, onSuccess, onClose, className }) => {
  return (
    <Box className={cx(classes.root, className)}>
      <Group justify="end">
        <ActionIcon
          variant="subtle"
          size={54}
          onClick={onClose}
        >
          <IconX
            stroke={1.2}
            size={32}
          />
        </ActionIcon>
      </Group>

      <Box className={classes.body}>
        <ProfileForm
          values={profile}
          onSuccess={onSuccess}
        />
      </Box>
    </Box>
  );
};

export default Form;
