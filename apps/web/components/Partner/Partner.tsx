'use client';

import * as React from 'react';

import { useAuth } from '#providers/AuthProvider';
import { IPartnerCreateQuery } from '#app/api/partners/route';
import { partnerService } from '#services/partnerService';

import Form from './Form';
import Body from './Body';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Partner: React.FC<Props> = () => {
  const { profile, doFetch } = useAuth();
  if (!profile) {
    return null;
  }

  const handleSuccess = async (value: IPartnerCreateQuery) => {
    await partnerService().create(value);
    await doFetch?.();
  };

  if (!profile.affiliate || !profile.legal_entity) {
    return <Form onSuccess={handleSuccess} />;
  }

  return <Body profile={profile} />;
};

export default Partner;
