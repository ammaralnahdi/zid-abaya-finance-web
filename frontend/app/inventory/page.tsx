const cards = [
  ["إجمالي المنتجات", "0"],
  ["قيمة المخزون", "0 ر.س"],
  ["منخفض المخزون", "0"],
  ["المستودعات", "1"],
];

export default function InventoryPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-2xl bg-slate-950 p-6 text-white">
          <h1 className="text-3xl font-bold">إدارة المخزون</h1>
          <p className="mt-2 text-slate-300">
            إدارة المنتجات والكميات والمستودعات وحركات المخزون
          </p>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([title, value]) => (
            <div key={title} className="rounded-2xl bg-white p-5 shadow">
              <p className="text-sm text-slate-500">{title}</p>
              <p className="mt-3 text-3xl font-bold">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">المنتجات</h2>
              <p className="mt-1 text-sm text-slate-500">
                المنتجات والكميات المتوفرة
              </p>
            </div>
            <button className="rounded-xl bg-slate-950 px-4 py-2 text-white">
              إضافة منتج
            </button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[700px] text-right">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="p-3">SKU</th>
                  <th className="p-3">المنتج</th>
                  <th className="p-3">التصنيف</th>
                  <th className="p-3">المستودع</th>
                  <th className="p-3">الكمية</th>
                  <th className="p-3">الحالة</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3">ABY-001</td>
                  <td className="p-3 font-semibold">عباية سوداء كلاسيكية</td>
                  <td className="p-3">عبايات</td>
                  <td className="p-3">المستودع الرئيسي</td>
                  <td className="p-3">0</td>
                  <td className="p-3 text-red-600">غير متوفر</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
