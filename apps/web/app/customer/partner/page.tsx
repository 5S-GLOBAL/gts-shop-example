import { redirect } from 'next/navigation';

import Partner from '#components/Partner';
import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';

export default async function PartnerPage() {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  }

  return <Partner />;
}
