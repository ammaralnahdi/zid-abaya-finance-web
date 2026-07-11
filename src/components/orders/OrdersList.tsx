'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Plus, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { PaginationControls } from './PaginationControls';

const mockOrders = [
  {
    id: 'ORD-001',
    customer: 'فاطمة أحمد',
    email: 'fatima@example.com',
    total: 1250,
    status: 'مكتملة',
    date: '2024-01-15',
    items: 3,
  },
  {
    id: 'ORD-002',
    customer: 'نور محمد',
    email: 'noor@example.com',
    total: 2500,
    status: 'قيد المعالجة',
    date: '2024-01-14',
    items: 5,
  },
  {
    id: 'ORD-003',
    customer: 'سارة علي',
    email: 'sarah@example.com',
    total: 890,
    status: 'مكتملة',
    date: '2024-01-13',
    items: 2,
  },
  {
    id: 'ORD-004',
    customer: 'ليا حسن',
    email: 'leya@example.com',
    total: 3200,
    status: 'قيد الشحن',
    date: '2024-01-12',
    items: 4,
  },
  {
    id: 'ORD-005',
    customer: 'مريم إبراهيم',
    email: 'maryam@example.com',
    total: 1890,
    status: 'معلقة',
    date: '2024-01-11',
    items: 2,
  },
];

export function OrdersList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.id.includes(searchTerm) ||
      order.customer.includes(searchTerm) ||
      order.email.includes(searchTerm);
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">الطلبات</h1>
        <p className="text-gray-600 mt-2">إدارة وتتبع الطلبات</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="البحث عن طلب..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">جميع الحالات</option>
            <option value="مكتملة">مكتملة</option>
            <option value="قيد المعالجة">قيد المعالجة</option>
            <option value="قيد الشحن">قيد الشحن</option>
            <option value="معلقة">معلقة</option>
          </select>
          <Link
            href="/dashboard/orders/create"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            <span>طلب جديد</span>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-gray-600 font-semibold">رقم الطلب</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">العميل</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">البريد الإلكتروني</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">المبلغ</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">الحالة</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">التاريخ</th>
                <th className="px-4 py-3 text-gray-600 font-semibold">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {paginatedOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-blue-600">
                    <Link href={`/dashboard/orders/${order.id}`}>{order.id}</Link>
                  </td>
                  <td className="px-4 py-3 text-gray-900">{order.customer}</td>
                  <td className="px-4 py-3 text-gray-600 text-sm">{order.email}</td>
                  <td className="px-4 py-3 text-gray-900 font-semibold">{order.total} ر.س</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-gray-600">{order.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </Link>
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">لا توجد طلبات</p>
          </div>
        )}

        {filteredOrders.length > 0 && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}