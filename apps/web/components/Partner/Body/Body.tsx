import * as React from 'react';
import cx from 'clsx';

import { IProfile } from '#types';
import { usePartners } from '#hooks/usePartners';

import classes from './Body.module.css';
import { Box, Stack } from '@mantine/core';

import Info from '../Info';
import Invoices from '../Invoices';
import Stats from '../Stats';
import QRCode from '../QRCode';
import Balance from '../Balance';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  profile: IProfile;
}>;

const Body: React.FC<Props> = ({ profile, className }) => {
  const { balance, fetchBalance } = usePartners();

  React.useEffect(() => {
    fetchBalance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box className={cx(classes.root, className)}>
      <Stack gap="xl">
        <Info profile={profile} />
        <Stats />

        <Box visibleFrom="sm">
          <Invoices />
        </Box>
      </Stack>

      <Stack className={classes.info}>
        {balance && <Balance value={balance} />}
        <QRCode value={profile.affiliate!.code} />
      </Stack>

      <Box hiddenFrom="sm">
        <Invoices />
      </Box>
    </Box>
  );
};

export default Body;
