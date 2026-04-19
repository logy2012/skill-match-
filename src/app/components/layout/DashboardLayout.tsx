import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

interface DashboardLayoutProps {
  children: ReactNode;
  role: 'student' | 'company' | 'admin';
  userName?: string;
}

export function DashboardLayout({ children, role, userName }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden lg:block">
        <Sidebar role={role} />
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar userName={userName} role={role} />
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}