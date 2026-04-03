'use client';

import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, Download, Calendar, Filter, ArrowUpRight, DollarSign, PieChart, Activity } from 'lucide-react';
import { KPICard } from '@/components/Dashboard/KPI';
import { RevenueChart } from '@/components/Dashboard/RevenueChart';

export default function ReportsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface tracking-tight font-bold">Advanced Reports</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2 tracking-tight">Financial audit ledger and asset compliance analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary h-12 flex items-center justify-center gap-2">
            <Calendar size={18} /><span>Date Range</span>
          </button>
          <button className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/10 h-12">
            <Download size={18} />
            <span>Generate Full Audit</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <KPICard label="Annual Yield" value="$1.2M" trend={{ value: "+8%", type: 'up' }} icon={<DollarSign size={20} />} />
        <KPICard label="Client Retention" value="94%" trend={{ value: "+2%", type: 'up' }} icon={<Activity size={20} />} />
        <KPICard label="AMC Compliance" value="98.2%" trend={{ value: "Stable", type: 'neutral' }} icon={<PieChart size={20} />} />
        <KPICard label="Risk Factor" value="Low" trend={{ value: "-4%", type: 'down' }} icon={<TrendingDown size={20} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-ledger">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest">Revenue Forecast</h3>
            <button className="p-2 hover:bg-surface-bright rounded-full text-on-surface-variant"><ArrowUpRight size={18} /></button>
          </div>
          <RevenueChart />
        </div>
        
        <div className="card-ledger">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest">Industry Distribution</h3>
            <button className="p-2 hover:bg-surface-bright rounded-full text-on-surface-variant"><Filter size={18} /></button>
          </div>
          <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-outline-variant/10 rounded-xl">
             <div className="text-center opacity-30">
               <BarChart3 size={40} className="mx-auto mb-4" />
               <p className="text-sm font-bold uppercase tracking-widest">Distribution Chart Pending</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
