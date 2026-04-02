'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface KPICardProps {
  label: string;
  value: string | number;
  trend?: {
    value: string;
    type: 'up' | 'down' | 'neutral';
  };
  icon?: React.ReactNode;
}

export function KPICard({ label, value, trend, icon }: KPICardProps) {
  return (
    <div className="card-ledger group hover:bg-surface-bright transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <div className="p-3 bg-primary/10 rounded-md text-primary transition-all duration-300">
          {icon}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-wider",
            trend.type === 'up' && "text-primary",
            trend.type === 'down' && "text-destructive",
            trend.type === 'neutral' && "text-on-surface-variant"
          )}>
            {trend.type === 'up' && <TrendingUp size={14} />}
            {trend.type === 'down' && <TrendingDown size={14} />}
            {trend.type === 'neutral' && <Minus size={14} />}
            {trend.value}
          </div>
        )}
      </div>
      <div>
        <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-2">{label}</p>
        <p className="text-[1.75rem] font-medium tracking-tight text-primary">{value}</p>
      </div>
    </div>
  );
}
