import { redirect } from 'next/navigation';

import Order from '#components/Order';
import { getCurrentUser } from '#providers/AuthProvider/utils/getCurrentUser';
import { getOrder } from '#hooks/useOrders/utils';
import { OrderProvider } from '#providers/OrderProvider';

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const profile = await getCurrentUser();

  if (!profile) {
    redirect('/');
  }

  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    redirect('/customer/orders');
  }

  return (
    <OrderProvider order={order}>
      <Order order={order} />
    </OrderProvider>
  );
}
