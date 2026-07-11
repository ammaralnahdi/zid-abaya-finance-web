'use client';

import Link from 'next/link';
import { ArrowRight, Download, Print } from 'lucide-react';

interface InvoiceViewProps {
  orderId: string;
}

export function InvoiceView({ orderId }: InvoiceViewProps) {
  return (
    <div className="p-6">
      <Link
        href={`/dashboard/orders/${orderId}`}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowRight size={20} />
        <span>العودة إلى الطلب</span>
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">فاتورة</h1>
            <p className="text-gray-600">رقم الطلب: ORD-001</p>
          </div>
          <div className="text-left">
            <h2 className="text-2xl font-bold text-blue-600">Zid Abaya</h2>
            <p className="text-gray-600 text-sm">الرياض، المملكة العربية السعودية</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">معلومات الفاتورة</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>رقم الفاتورة: INV-001</p>
              <p>التاريخ: 2024-01-15</p>
              <p>تاريخ الاستحقاق: 2024-02-15</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">معلومات العميل</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>الاسم: فاطمة أحمد</p>
              <p>البريد الإلكتروني: fatima@example.com</p>
              <p>الهاتف: +966501234567</p>
            </div>
          </div>
        </div>

        <div className="mb-8 overflow-x-auto">
          <table className="w-full text-right">
            <thead className="border-t border-b bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-gray-600 font-semibold">الوصف</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">الكمية</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">السعر</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-4 py-3">عباية فاخرة</td>
                <td className="px-4 py-3 text-center">1</td>
                <td className="px-4 py-3">500 ر.س</td>
                <td className="px-4 py-3 font-semibold">500 ر.س</td>
              </tr>
              <tr className="border-b">
                <td className="px-4 py-3">عباية مزخرفة</td>
                <td className="px-4 py-3 text-center">1</td>
                <td className="px-4 py-3">400 ر.س</td>
                <td className="px-4 py-3 font-semibold">400 ر.س</td>
              </tr>
              <tr>
                <td className="px-4 py-3">إكسسوارات</td>
                <td className="px-4 py-3 text-center">2</td>
                <td className="px-4 py-3">50 ر.س</td>
                <td className="px-4 py-3 font-semibold">100 ر.س</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end mb-8">
          <div className="w-64">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">المجموع الفرعي:</span>
              <span className="text-gray-900 font-semibold">1000 ر.س</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">الضريبة (15%):</span>
              <span className="text-gray-900 font-semibold">150 ر.س</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">الشحن:</span>
              <span className="text-gray-900 font-semibold">100 ر.س</span>
            </div>
            <div className="border-t pt-2 flex justify-between">
              <span className="font-bold text-gray-900">الإجمالي:</span>
              <span className="text-xl font-bold text-blue-600">1250 ر.س</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-8">
          <p className="text-gray-600 text-sm">شكراً لك على عملك معنا</p>
        </div>
      </div>

      <div className="flex gap-3 mt-6 justify-center">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Download size={20} />
          <span>تحميل PDF</span>
        </button>
        <button className="px-6 py-2 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
          <Print size={20} />
          <span>طباعة</span>
        </button>
      </div>
    </div>
  );
}