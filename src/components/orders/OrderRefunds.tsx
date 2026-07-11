'use client';

import Link from 'next/link';
import { ArrowRight, DollarSign, Plus } from 'lucide-react';
import { useState } from 'react';

interface OrderRefundsProps {
  orderId: string;
}

const mockRefunds = [
  {
    id: 'REF-001',
    amount: 500,
    reason: 'استرجاع منتج',
    date: '2024-01-18',
    status: 'مرفوعة',
    method: 'رصيد الحساب',
  },
];

export function OrderRefunds({ orderId }: OrderRefundsProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-6">
      <Link
        href={`/dashboard/orders/${orderId}`}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowRight size={20} />
        <span>العودة إلى الطلب</span>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-green-600" size={24} />
            <h3 className="font-semibold text-gray-600">إجمالي المردودات</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">500 ر.س</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-blue-600" size={24} />
            <h3 className="font-semibold text-gray-600">المرفوعة</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">500 ر.س</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-orange-600" size={24} />
            <h3 className="font-semibold text-gray-600">قيد المعالجة</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">0 ر.س</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">طلبات المردودات</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            <span>طلب مردود جديد</span>
          </button>
        </div>

        {showForm && (
          <div className="mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">طلب مردود جديد</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-900 font-semibold mb-2">المبلغ</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                  <span className="text-gray-900 font-semibold">ر.س</span>
                </div>
              </div>
              <div>
                <label className="block text-gray-900 font-semibold mb-2">السبب</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>اختر السبب</option>
                  <option>استرجاع منتج</option>
                  <option>تصحيح السعر</option>
                  <option>عطل في المنتج</option>
                  <option>أخرى</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-900 font-semibold mb-2">طريقة المردود</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>رصيد الحساب</option>
                  <option>التحويل البنكي</option>
                  <option>بطاقة الائتمان</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">إرسال</button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {mockRefunds.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-gray-600 font-semibold">رقم المردود</th>
                  <th className="px-4 py-3 text-gray-600 font-semibold">المبلغ</th>
                  <th className="px-4 py-3 text-gray-600 font-semibold">السبب</th>
                  <th className="px-4 py-3 text-gray-600 font-semibold">الطريقة</th>
                  <th className="px-4 py-3 text-gray-600 font-semibold">الحالة</th>
                  <th className="px-4 py-3 text-gray-600 font-semibold">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {mockRefunds.map((ref) => (
                  <tr key={ref.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-blue-600">{ref.id}</td>
                    <td className="px-4 py-3 text-gray-900 font-semibold">{ref.amount} ر.س</td>
                    <td className="px-4 py-3 text-gray-600">{ref.reason}</td>
                    <td className="px-4 py-3 text-gray-600">{ref.method}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                        {ref.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{ref.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <DollarSign className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">لا توجد طلبات مردودات</p>
          </div>
        )}
      </div>
    </div>
  );
}