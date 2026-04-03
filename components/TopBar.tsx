'use client';

import React from 'react';
import { Search, Bell, HelpCircle, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export function TopBar() {
  const { user } = useAuth();

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 z-30 h-20 bg-surface/80 backdrop-blur-xl px-10 flex items-center justify-between border-b border-outline-variant/10 shadow-sm">
      {/* Search Section */}
      <div className="flex-1 max-w-lg">
        <div className="relative group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search contracts, assets, clients..." 
            className="w-full bg-surface-container-high/50 border-b-2 border-transparent rounded-xl text-sm py-3 pl-12 pr-6 focus:border-primary outline-none transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Actions Section */}
      <div className="flex items-center gap-6">
        <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-xl transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-surface"></span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-xl transition-all">
          <HelpCircle size={20} />
        </button>
        
        {/* User Identity Highlight */}
        <div className="flex items-center gap-4 cursor-pointer group pl-4 border-l border-outline-variant/20 ml-2">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors uppercase tracking-wider">
              {user?.name || 'Administrator'}
            </p>
            <p className="text-[10px] text-primary font-bold uppercase tracking-[0.15em] mt-0.5 opacity-80">
              {user?.role || 'Verified'} Session
            </p>
          </div>
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all border border-primary/20 capitalize font-bold shadow-sm">
            {user?.name?.charAt(0) || <User size={20} />}
          </div>
        </div>
      </div>
    </header>
  );
}
