'use client';

import Link from 'next/link';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface OrderItem {
  id: number;
  product: string;
  quantity: number;
  price: number;
}

export function CreateOrderForm() {
  const [items, setItems] = useState<OrderItem[]>([
    { id: 1, product: '', quantity: 1, price: 0 },
  ]);

  const addItem = () => {
    setItems([
      ...items,
      { id: Math.max(...items.map((i) => i.id), 0) + 1, product: '', quantity: 1, price: 0 },
    ]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: number, field: string, value: any) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const tax = Math.round(subtotal * 0.15);
  const total = subtotal + tax + 100;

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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">إنشاء طلب جديد</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">اسم العميل</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="أدخل اسم العميل"
                  />
                </div>
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="البريد الإلكتروني"
                  />
                </div>
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">الهاتف</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="رقم الهاتف"
                  />
                </div>
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">العنوان</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="عنوان التسليم"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">العناصر</h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 items-end">
                      <div className="flex-1">
                        <label className="block text-gray-900 text-sm font-semibold mb-1">المنتج</label>
                        <input
                          type="text"
                          value={item.product}
                          onChange={(e) => updateItem(item.id, 'product', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="اسم المنتج"
                        />
                      </div>
                      <div className="w-24">
                        <label className="block text-gray-900 text-sm font-semibold mb-1">الكمية</label>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="w-28">
                        <label className="block text-gray-900 text-sm font-semibold mb-1">السعر</label>
                        <input
                          type="number"
                          min="0"
                          value={item.price}
                          onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      {items.length > 1 && (
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={addItem}
                  className="mt-3 px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                >
                  <Plus size={20} />
                  <span>إضافة عنصر</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 h-fit sticky top-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">ملخص الطلب</h3>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-600">المجموع الفرعي</span>
              <span className="font-semibold text-gray-900">{subtotal} ر.س</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الضريبة (15%)</span>
              <span className="font-semibold text-gray-900">{tax} ر.س</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الشحن</span>
              <span className="font-semibold text-gray-900">100 ر.س</span>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="font-bold text-gray-900">الإجمالي</span>
              <span className="text-xl font-bold text-blue-600">{total} ر.س</span>
            </div>
          </div>
          <div className="space-y-2">
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              إنشاء الطلب
            </button>
            <Link
              href="/dashboard/orders"
              className="block w-full px-4 py-2 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-center"
            >
              إلغاء
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}