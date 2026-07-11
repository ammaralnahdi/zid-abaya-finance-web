'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, ShoppingCart, Package, Factory, DollarSign, FileText, Settings } from 'lucide-react';

const navItems = [
  { label: 'لوحة التحكم', href: '/dashboard', icon: LayoutDashboard },
  { label: 'الطلبات', href: '/dashboard/orders', icon: ShoppingCart },
  { label: 'المخزون', href: '/dashboard/inventory', icon: Package },
  { label: 'الإنتاج', href: '/dashboard/manufacturing', icon: Factory },
  { label: 'المالية', href: '/dashboard/finance', icon: DollarSign },
  { label: 'التقارير', href: '/dashboard/reports', icon: FileText },
  { label: 'الإعدادات', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-blue-600 text-white md:hidden"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`
        fixed top-0 right-0 h-screen w-64 bg-white border-l border-gray-200 
        transform transition-transform duration-300 z-40 overflow-y-auto
        ${open ? 'translate-x-0' : 'translate-x-full'}
        md:translate-x-0 md:static md:w-64
      `}>
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">Zid ERP</h1>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-blue-50 text-blue-600 font-semibold' 
                    : 'text-gray-700 hover:bg-gray-50'}
                `}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}