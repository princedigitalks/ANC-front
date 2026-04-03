'use client';

import React from 'react';
import { RefreshCw, Plus, Search, Filter, Download, ArrowUpRight, Clock, Calendar, AlertCircle } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

const mockRenewals = [
  { id: '1', client: 'TechFlow Solutions', service: 'Server Maintenance', value: '$2,400', expiry: '2026-05-15', status: 'pending', priority: 'high' },
  { id: '2', client: 'Alpha Corp', service: 'Managed IT Support', value: '$5,000', expiry: '2026-05-20', status: 'in-review', priority: 'urgent' },
  { id: '3', client: 'Zion Healthcare', service: 'Backup & Recovery', value: '$1,500', expiry: '2026-06-10', status: 'pending', priority: 'medium' },
];

export default function RenewalsPage() {
  const columns = [
    { header: 'Client / Contract', accessor: (item: any) => (
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
          <RefreshCw size={18} />
        </div>
        <div>
          <p className="font-bold text-[0.875rem] text-on-surface">{item.client}</p>
          <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest">{item.service}</p>
        </div>
      </div>
    )},
    { header: 'Expiry Date', accessor: (item: any) => (
      <div className="flex items-center gap-2">
        <Calendar size={14} className="text-on-surface-variant" />
        <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{new Date(item.expiry).toLocaleDateString()}</span>
      </div>
    )},
    { header: 'Status', accessor: (item: any) => (
      <div className="flex items-center gap-2.5">
        <div className={`w-2 h-2 rounded-full ${item.status === 'pending' ? 'bg-primary' : 'bg-primary-container'} animate-pulse`} />
        <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.status === 'pending' ? 'text-primary' : 'text-on-surface-variant'}`}>{item.status}</span>
      </div>
    )},
    { header: 'Priority', accessor: (item: any) => (
       <div className="flex items-center gap-2">
         {item.priority === 'urgent' && <AlertCircle size={14} className="text-destructive" />}
         <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.priority === 'urgent' ? 'text-destructive' : 'text-on-surface-variant'}`}>{item.priority}</span>
       </div>
    )},
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface tracking-tight font-bold">Renewals Management</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2 tracking-tight">Proactive lifecycle control for expiring AMCs and domain assets</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary h-12 flex items-center justify-center gap-2">
            <Download size={18} /><span>System Audit</span>
          </button>
          <button className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/10 h-12">
            <Plus size={18} />
            <span>New Renewal Action</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50" />
          <input type="text" placeholder="Search renewal ledger..." className="input-ledger w-full pl-12 h-12" />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50" />
          <select className="input-ledger w-full pl-12 h-12 appearance-none cursor-pointer">
            <option>All Priorities</option>
            <option>Urgent Only</option>
            <option>High Priority</option>
          </select>
        </div>
        <button className="btn-secondary h-12 flex items-center justify-center gap-2">
          Master Audit Log <ArrowUpRight size={16} />
        </button>
      </div>

      <DataTable data={mockRenewals} columns={columns} />
    </div>
  );
}
