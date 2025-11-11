import { redirect } from 'next/navigation';

import Orders from '#components/Orders';
import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';

export default async function OrdersPage() {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  }

  return <Orders />;
}
