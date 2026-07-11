'use client';

import Link from 'next/link';
import { ArrowRight, Package, Plus } from 'lucide-react';
import { useState } from 'react';

interface OrderReturnsProps {
  orderId: string;
}

const mockReturns = [
  {
    id: 'RET-001',
    item: 'عباية فاخرة',
    reason: 'لا تناسب الحجم',
    date: '2024-01-18',
    status: 'معلقة',
    quantity: 1,
  },
];

export function OrderReturns({ orderId }: OrderReturnsProps) {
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

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">الاسترجاعات</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            <span>طلب استرجاع جديد</span>
          </button>
        </div>

        {showForm && (
          <div className="mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">طلب استرجاع جديد</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-900 font-semibold mb-2">المنتج</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>عباية فاخرة</option>
                  <option>عباية مزخرفة</option>
                  <option>إكسسوارات</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-900 font-semibold mb-2">السبب</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>اختر السبب</option>
                  <option>لا يناسب الحجم</option>
                  <option>عيب في المنتج</option>
                  <option>غير مطابق للصورة</option>
                  <option>أخرى</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-900 font-semibold mb-2">الملاحظات</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                  placeholder="أضف أي ملاحظات إضافية..."
                ></textarea>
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

        {mockReturns.length > 0 ? (
          <div className="space-y-4">
            {mockReturns.map((ret) => (
              <div key={ret.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">{ret.item}</p>
                    <p className="text-sm text-gray-600">رقم الاسترجاع: {ret.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    ret.status === 'معلقة'
                      ? 'bg-yellow-50 text-yellow-700'
                      : 'bg-green-50 text-green-700'
                  }`}>
                    {ret.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">السبب</p>
                    <p className="font-semibold text-gray-900">{ret.reason}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">الكمية</p>
                    <p className="font-semibold text-gray-900">{ret.quantity}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">التاريخ</p>
                    <p className="font-semibold text-gray-900">{ret.date}</p>
                  </div>
                  <div>
                    <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm font-medium">
                      عرض التفاصيل
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Package className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">لا توجد طلبات استرجاع</p>
          </div>
        )}
      </div>
    </div>
  );
}