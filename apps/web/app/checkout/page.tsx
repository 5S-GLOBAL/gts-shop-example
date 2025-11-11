import { redirect } from 'next/navigation';

import Checkout from '#components/Checkout';
import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';

export default async function CheckoutPage() {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  }

  return <Checkout />;
}
