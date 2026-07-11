'use client';

import { OrderRefunds } from '@/components/orders/OrderRefunds';

export default function RefundsPage({
  params,
}: {
  params: { id: string };
}) {
  return <OrderRefunds orderId={params.id} />;
}