'use client';

import { OrderReturns } from '@/components/orders/OrderReturns';

export default function ReturnsPage({
  params,
}: {
  params: { id: string };
}) {
  return <OrderReturns orderId={params.id} />;
}