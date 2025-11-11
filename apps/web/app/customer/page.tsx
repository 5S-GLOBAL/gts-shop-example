import { redirect } from 'next/navigation';

import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';

export default async function CustomerPage() {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  } else {
    redirect('/customer/profile');
  }
}
