import { redirect } from 'next/navigation';

import Profile from '#components/Profile';
import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';

export default async function ProfilePage() {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  }

  return <Profile />;
}
