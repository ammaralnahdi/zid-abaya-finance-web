'use client';

import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { KPICards } from '@/components/dashboard/KPICards';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { OrdersChart } from '@/components/dashboard/OrdersChart';
import { RecentOrders } from '@/components/dashboard/RecentOrders';

export default function DashboardPage() {
  return (
    <div className="p-6">
      <DashboardHeader />
      <KPICards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <RevenueChart />
        <OrdersChart />
      </div>
      <div className="mt-6">
        <RecentOrders />
      </div>
    </div>
  );
}