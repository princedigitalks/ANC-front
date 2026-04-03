'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Globe, 
  FileText, 
  RefreshCw, 
  UserMinus, 
  CheckSquare, 
  BarChart3, 
  Settings,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '@/hooks/useAuth';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Architecture Overview', href: '/', icon: LayoutDashboard },
  { name: 'Client Directory', href: '/clients', icon: Users },
  { name: 'Domain Assets', href: '/domains', icon: Globe },
  { name: 'AMC Contracts', href: '/contracts', icon: FileText },
  { name: 'Renewals Management', href: '/renewals', icon: RefreshCw },
  { name: 'Lost Clients', href: '/lost-clients', icon: UserMinus },
  { name: 'Tasks & Follow-ups', href: '/tasks', icon: CheckSquare },
  { name: 'Advanced Reports', href: '/reports', icon: BarChart3 },
  { name: 'System Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-white rounded-md shadow-lg"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-surface-container-low border-r border-outline-variant/10 transform transition-transform duration-300 ease-in-out lg:translate-x-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-linear-to-br from-primary to-primary-container rounded-md flex items-center justify-center shadow-lg shadow-primary/10">
                <span className="text-on-primary font-bold text-xl">A</span>
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-on-surface">AMC Portal</h1>
                <p className="text-[11px] text-on-surface-variant font-medium uppercase tracking-wider">Architectural Ledger</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 rounded-xl",
                    isActive 
                      ? "bg-primary/10 text-primary shadow-sm" 
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright"
                  )}
                >
                  <item.icon size={18} className={cn(isActive ? "text-primary" : "text-on-surface-variant")} />
                  <span className="font-semibold">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer Section: User Profile & Logout */}
          <div className="p-6 border-t border-outline-variant/10">
            <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-surface-container-high/50 border border-outline-variant/20 shadow-sm group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0 border border-primary/20 capitalize">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-on-surface truncate tracking-tight">{user?.name || 'User'}</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest truncate mt-0.5 opacity-70">{user?.role || 'Guest'}</p>
                </div>
              </div>
              <button 
                onClick={logout}
                className="p-2 text-on-surface-variant hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                title="Terminate Session"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
