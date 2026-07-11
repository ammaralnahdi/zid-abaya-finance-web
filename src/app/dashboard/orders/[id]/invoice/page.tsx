'use client';

import { InvoiceView } from '@/components/orders/InvoiceView';

export default function InvoicePage({
  params,
}: {
  params: { id: string };
}) {
  return <InvoiceView orderId={params.id} />;
}