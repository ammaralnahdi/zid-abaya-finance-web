'use client';

import Link from 'next/link';
import { ArrowRight, Truck, Package, MapPin } from 'lucide-react';

interface OrderShippingProps {
  orderId: string;
}

export function OrderShipping({ orderId }: OrderShippingProps) {
  return (
    <div className="p-6">
      <Link
        href={`/dashboard/orders/${orderId}`}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowRight size={20} />
        <span>العودة إلى الطلب</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">معلومات الشحن</h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Truck className="text-blue-600" size={24} />
                  <span className="font-semibold text-gray-900">رقم التتبع: TR123456789</span>
                </div>
                <p className="text-sm text-gray-600 mr-9">أرامكس - الخدمة السريعة</p>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">عنوان الشحن</h3>
                <div className="flex gap-3">
                  <MapPin className="text-gray-600 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-gray-900">فاطمة أحمد</p>
                    <p className="text-gray-600 text-sm">الرياض، المملكة العربية السعودية</p>
                    <p className="text-gray-600 text-sm">الرمز البريدي: 11111</p>
                    <p className="text-gray-600 text-sm">الهاتف: +966501234567</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">تفاصيل الطرد</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">الوزن:</span>
                    <span className="text-gray-900 font-semibold">2.5 كجم</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">الأبعاد:</span>
                    <span className="text-gray-900 font-semibold">30 × 20 × 15 سم</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">تاريخ الشحن:</span>
                    <span className="text-gray-900 font-semibold">2024-01-17</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">التاريخ المتوقع:</span>
                    <span className="text-gray-900 font-semibold">2024-01-20</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">خطوات التتبع</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <p className="text-gray-900">تم استلام الطرد</p>
                <span className="text-gray-500 text-sm">2024-01-17 10:00 ص</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <p className="text-gray-900">تم فرز الطرد</p>
                <span className="text-gray-500 text-sm">2024-01-17 02:00 م</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <p className="text-gray-900">في الطريق</p>
                <span className="text-gray-500 text-sm">قريباً</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 h-fit">
          <h3 className="font-semibold text-gray-900 mb-4">ملخص الطلب</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">رقم الطلب:</span>
              <span className="font-semibold text-gray-900">ORD-001</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الحالة:</span>
              <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-semibold">قيد الشحن</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">التكلفة:</span>
              <span className="font-semibold text-gray-900">100 ر.س</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}