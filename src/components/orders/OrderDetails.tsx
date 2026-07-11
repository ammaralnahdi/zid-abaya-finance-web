'use client';

import Link from 'next/link';
import { ArrowRight, Download, Print, Edit2 } from 'lucide-react';
import { OrderTimeline } from './OrderTimeline';
import { OrderItemsTable } from './OrderItemsTable';
import { StatusBadge } from './StatusBadge';

interface OrderDetailsProps {
  orderId: string;
}

const mockOrder = {
  id: 'ORD-001',
  customer: 'فاطمة أحمد',
  email: 'fatima@example.com',
  phone: '+966501234567',
  status: 'قيد الشحن',
  date: '2024-01-15',
  total: 1250,
  subtotal: 1000,
  tax: 150,
  shipping: 100,
  address: 'الرياض، المملكة العربية السعودية',
  items: [
    { id: 1, name: 'عباية فاخرة', quantity: 1, price: 500, total: 500 },
    { id: 2, name: 'عباية مزخرفة', quantity: 1, price: 400, total: 400 },
    { id: 3, name: 'إكسسوارات', quantity: 2, price: 50, total: 100 },
  ],
  timeline: [
    { status: 'تم استلام الطلب', date: '2024-01-15 10:30 ص', completed: true },
    { status: 'تم التأكيد', date: '2024-01-15 02:00 م', completed: true },
    { status: 'قيد المعالجة', date: '2024-01-16 09:00 ص', completed: true },
    { status: 'قيد الشحن', date: '2024-01-17 03:30 م', completed: true },
    { status: 'تم التسليم', date: 'قريباً', completed: false },
  ],
};

export function OrderDetails({ orderId }: OrderDetailsProps) {
  return (
    <div className="p-6">
      <Link
        href="/dashboard/orders"
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowRight size={20} />
        <span>العودة إلى الطلبات</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{mockOrder.id}</h1>
                <p className="text-gray-600 mt-1">{mockOrder.date}</p>
              </div>
              <StatusBadge status={mockOrder.status} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-600 text-sm">العميل</p>
                <p className="font-semibold text-gray-900">{mockOrder.customer}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">البريد الإلكتروني</p>
                <p className="font-semibold text-gray-900">{mockOrder.email}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">الهاتف</p>
                <p className="font-semibold text-gray-900">{mockOrder.phone}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">العنوان</p>
                <p className="font-semibold text-gray-900 text-sm">{mockOrder.address}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">العناصر</h2>
            <OrderItemsTable items={mockOrder.items} />
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">الجدول الزمني</h2>
            <OrderTimeline timeline={mockOrder.timeline} />
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">الإجراءات السريعة</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Link
                href={`/dashboard/orders/${orderId}/invoice`}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2 justify-center"
              >
                <Download size={18} />
                <span className="text-sm">الفاتورة</span>
              </Link>
              <Link
                href={`/dashboard/orders/${orderId}/shipping`}
                className="px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors flex items-center gap-2 justify-center"
              >
                <span className="text-sm">الشحن</span>
              </Link>
              <Link
                href={`/dashboard/orders/${orderId}/returns`}
                className="px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors flex items-center gap-2 justify-center"
              >
                <span className="text-sm">الاسترجاع</span>
              </Link>
              <Link
                href={`/dashboard/orders/${orderId}/refunds`}
                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-2 justify-center"
              >
                <span className="text-sm">استرجاع المبلغ</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">ملخص الطلب</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">المجموع الفرعي</span>
                <span className="text-gray-900 font-semibold">{mockOrder.subtotal} ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الضريبة</span>
                <span className="text-gray-900 font-semibold">{mockOrder.tax} ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الشحن</span>
                <span className="text-gray-900 font-semibold">{mockOrder.shipping} ر.س</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-bold text-gray-900">الإجمالي</span>
                <span className="text-xl font-bold text-blue-600">{mockOrder.total} ر.س</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">معلومات الشحن</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <p className="font-semibold text-gray-900">رقم التتبع: <span className="font-mono">TR123456789</span></p>
              <p>الناقل: أرامكس</p>
              <p>الحالة: قيد الطريق</p>
              <p>التاريخ المتوقع: 2024-01-20</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}