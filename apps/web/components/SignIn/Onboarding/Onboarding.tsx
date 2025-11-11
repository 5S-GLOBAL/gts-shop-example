import * as React from 'react';
import { IProfile } from '#types';
import { useToggle } from '@mantine/hooks';

import Congratulations from './Congratulations';
import Form from './Form';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile;
  onSuccess: () => void;
  onClose: () => void;
}>;

const Onboarding: React.FC<Props> = ({ onSuccess, onClose, profile }) => {
  const [value, toggle] = useToggle(['congratulations', 'form']);

  return (
    <>
      {value === 'congratulations' && <Congratulations onSubmit={() => toggle('form')} />}

      {value === 'form' && (
        <Form
          profile={profile}
          onSuccess={onSuccess}
          onClose={onClose}
        />
      )}
    </>
  );
};

export default Onboarding;
