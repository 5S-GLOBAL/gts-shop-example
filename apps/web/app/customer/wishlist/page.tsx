import { redirect } from 'next/navigation';

import Wishlist from '#components/Wishlist';
import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';

export default async function WishlistPage() {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  }

  return <Wishlist />;
}
