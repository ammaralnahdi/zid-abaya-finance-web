'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

const kpis = [
  {
    label: 'الإيرادات الكلية',
    value: '524,890 ر.س',
    change: 12.5,
    isPositive: true,
  },
  {
    label: 'الطلبات',
    value: '1,248',
    change: 8.2,
    isPositive: true,
  },
  {
    label: 'العملاء',
    value: '3,456',
    change: 15.3,
    isPositive: true,
  },
  {
    label: 'هامش الربح',
    value: '34.2%',
    change: -2.1,
    isPositive: false,
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <div key={kpi.label} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <p className="text-gray-600 text-sm font-medium">{kpi.label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{kpi.value}</p>
          <div className="flex items-center gap-1 mt-2">
            {kpi.isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span className={`text-sm font-medium ${kpi.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(kpi.change)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}