'use client';

import React from 'react';
import { Globe, Plus, Search, Filter, Download, ArrowUpRight, Shield, Activity, HardDrive, AlertCircle } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

const mockDomains = [
  { id: '1', name: 'techflow-solutions.com', registrar: 'GoDaddy', expiry: '2026-12-15', status: 'active', type: 'Production' },
  { id: '2', name: 'global-logistics.io', registrar: 'Namecheap', expiry: '2026-06-20', status: 'expiring', type: 'Staging' },
  { id: '3', name: 'alpha-corp.net', registrar: 'Cloudflare', expiry: '2027-01-10', status: 'active', type: 'Legacy' },
];

export default function DomainsPage() {
  const columns = [
    {
      header: 'Domain Name', accessor: (item: any) => (
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Globe size={18} />
          </div>
          <div>
            <p className="font-bold text-[0.875rem] text-on-surface">{item.name}</p>
            <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest">{item.registrar}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Environment', accessor: (item: any) => (
        <div className="flex items-center gap-2">
          <Activity size={14} className="text-on-surface-variant" />
          <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{item.type}</span>
        </div>
      )
    },
    {
      header: 'Expiry Date', accessor: (item: any) => (
        <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{new Date(item.expiry).toLocaleDateString()}</span>
      )
    },
    {
      header: 'Status', accessor: (item: any) => (
        <div className="flex items-center gap-2.5">
          <div className={`w-2 h-2 rounded-full ${item.status === 'active' ? 'bg-primary' : 'bg-destructive'} animate-pulse`} />
          <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.status === 'active' ? 'text-primary' : 'text-destructive'}`}>{item.status}</span>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Domain Assets</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Manage and monitor global domain registrar lifecycle</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2"><Download size={18} /><span>System Export</span></button>
          <button className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/10">
            <Plus size={18} />
            <span>New Domain</span>
          </button>
        </div>
      </div>

      {/* Domain Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card-ledger border-l-4 border-l-primary flex items-center gap-6">
          <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary border border-primary/10">
            <Shield size={24} />
          </div>
          <div>
            <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Reg</p>
            <p className="text-[1.5rem] font-bold text-on-surface leading-none">42</p>
          </div>
        </div>
        <div className="card-ledger flex items-center gap-6">
          <div className="w-14 h-14 bg-surface-container-high rounded-2xl flex items-center justify-center text-on-surface-variant border border-outline-variant/10">
            <HardDrive size={24} />
          </div>
          <div>
            <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">DNS Clusters</p>
            <p className="text-[1.5rem] font-bold text-on-surface leading-none">12</p>
          </div>
        </div>
        <div className="card-ledger flex items-center gap-6">
          <div className="w-14 h-14 bg-destructive/5 rounded-2xl flex items-center justify-center text-destructive border border-destructive/10">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Expiring</p>
            <p className="text-[1.5rem] font-bold text-destructive leading-none">5</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50" />
          <input type="text" placeholder="Search domain ledger..." className="input-ledger w-full pl-12 h-12" />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50" />
          <select className="input-ledger w-full pl-12 h-12 appearance-none cursor-pointer">
            <option>All Statuses</option>
            <option>Active Only</option>
            <option>Expiring (30 Days)</option>
          </select>
        </div>
        <button className="btn-secondary h-12 flex items-center justify-center gap-2">
          Advanced Audit Ledger <ArrowUpRight size={16} />
        </button>
      </div>

      <DataTable data={mockDomains} columns={columns} />
    </div>
  );
}
