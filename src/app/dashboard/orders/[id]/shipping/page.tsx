'use client';

import { OrderShipping } from '@/components/orders/OrderShipping';

export default function OrderShippingPage({
  params,
}: {
  params: { id: string };
}) {
  return <OrderShipping orderId={params.id} />;
}