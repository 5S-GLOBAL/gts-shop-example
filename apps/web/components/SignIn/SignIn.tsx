import * as React from 'react';
import dynamic from 'next/dynamic';
import { useAuth } from '#providers/AuthProvider/index.ts';

import { Drawer } from '@mantine/core';
import Onboarding from './Onboarding';

const Authentication = dynamic(() => import('./Authentication'), { ssr: false });

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  opened: boolean;
  onClose: () => void;
}>;

const SignIn: React.FC<Props> = ({ opened, onClose }) => {
  const { profile, doFetch } = useAuth();

  const isSignedOut = !profile;
  const isSignedIn = profile;
  const isCreated = isSignedIn && profile.status === 'created';
  const isFilled = isSignedIn && profile.status === 'filled';

  React.useEffect(() => {
    if (!isFilled) return;

    onClose();
    window.location.reload();
  }, [isFilled, onClose]);

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="lg"
      padding={0}
      withCloseButton={false}
      keepMounted={false}
    >
      {isSignedOut && (
        <Authentication
          onSuccess={doFetch!}
          onClose={onClose}
        />
      )}

      {isCreated && (
        <Onboarding
          profile={profile}
          onSuccess={doFetch!}
          onClose={onClose}
        />
      )}
    </Drawer>
  );
};

export default SignIn;
