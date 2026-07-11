export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold text-slate-800">
          Zid Abaya Finance & Governance
        </h1>

        <p className="mt-3 text-slate-600">
          لوحة التحكم الرئيسية لإدارة متجر العبايات
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">إجمالي المبيعات</h2>
            <p className="mt-2 text-3xl font-bold">0 ر.س</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">الطلبات</h2>
            <p className="mt-2 text-3xl font-bold">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">المخزون</h2>
            <p className="mt-2 text-3xl font-bold">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">الأرباح</h2>
            <p className="mt-2 text-3xl font-bold">0 ر.س</p>
          </div>
        </div>
      </div>
    </main>
  );
}