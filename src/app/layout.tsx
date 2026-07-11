import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import '@/styles/globals.css';

const cairo = Cairo({ subsets: ['arabic'] });

export const metadata: Metadata = {
  title: 'Zid Abaya Finance & Governance',
  description: 'Enterprise ERP System for Zid Fashion Business',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={cairo.className}>
        {children}
      </body>
    </html>
  );
}