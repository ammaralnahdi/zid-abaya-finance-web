'use client';

const orders = [
  {
    id: '#ORD-001',
    customer: 'فاطمة أحمد',
    amount: '1,250 ر.س',
    status: 'مكتملة',
    date: '2024-01-15',
  },
  {
    id: '#ORD-002',
    customer: 'نور محمد',
    amount: '2,500 ر.س',
    status: 'قيد المعالجة',
    date: '2024-01-14',
  },
  {
    id: '#ORD-003',
    customer: 'سارة علي',
    amount: '890 ر.س',
    status: 'مكتملة',
    date: '2024-01-13',
  },
];

export function RecentOrders() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مكتملة':
        return 'bg-green-50 text-green-700';
      case 'قيد المعالجة':
        return 'bg-yellow-50 text-yellow-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">الطلبات الأخيرة</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead className="border-b">
            <tr>
              <th className="px-4 py-2 text-gray-600 font-semibold">رقم الطلب</th>
              <th className="px-4 py-2 text-gray-600 font-semibold">العميل</th>
              <th className="px-4 py-2 text-gray-600 font-semibold">المبلغ</th>
              <th className="px-4 py-2 text-gray-600 font-semibold">الحالة</th>
              <th className="px-4 py-2 text-gray-600 font-semibold">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{order.id}</td>
                <td className="px-4 py-3 text-gray-600">{order.customer}</td>
                <td className="px-4 py-3 text-gray-900 font-semibold">{order.amount}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}