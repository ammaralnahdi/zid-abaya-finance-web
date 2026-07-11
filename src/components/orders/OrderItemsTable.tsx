interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface OrderItemsTableProps {
  items: OrderItem[];
}

export function OrderItemsTable({ items }: OrderItemsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right">
        <thead className="border-b bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-gray-600 font-semibold">اسم المنتج</th>
            <th className="px-4 py-3 text-gray-600 font-semibold">الكمية</th>
            <th className="px-4 py-3 text-gray-600 font-semibold">السعر</th>
            <th className="px-4 py-3 text-gray-600 font-semibold">الإجمالي</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-900">{item.name}</td>
              <td className="px-4 py-3 text-gray-600 text-center">{item.quantity}</td>
              <td className="px-4 py-3 text-gray-900">{item.price} ر.س</td>
              <td className="px-4 py-3 font-semibold text-gray-900">{item.total} ر.س</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}