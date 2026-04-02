'use client';

import React from 'react';
import { Plus, Search, Filter, Download, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

interface Contract {
  id: string;
  client: string;
  service: string;
  value: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'pending' | 'expired';
}

const contracts: Contract[] = [
  { id: '1', client: 'TechFlow Solutions', service: 'Server Maintenance', value: '$2,400', startDate: '2025-01-01', endDate: '2026-01-01', status: 'active' },
  { id: '2', client: 'Global Logistics Ltd', service: 'Security Suite', value: '$1,200', startDate: '2025-03-15', endDate: '2026-03-15', status: 'active' },
  { id: '3', client: 'Alpha Corp', service: 'Managed IT Support', value: '$5,000', startDate: '2025-06-01', endDate: '2026-06-01', status: 'active' },
  { id: '4', client: 'Creative Studio', service: 'Cloud Hosting', value: '$800', startDate: '2025-02-10', endDate: '2026-02-10', status: 'expired' },
  { id: '5', client: 'Zion Healthcare', service: 'Backup & Recovery', value: '$1,500', startDate: '2025-09-01', endDate: '2026-09-01', status: 'active' },
];

const columns = [
  { header: 'Client / Service', accessor: (item: Contract) => (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-md bg-surface-container-low flex items-center justify-center text-on-surface-variant">
        <FileText size={20} />
      </div>
      <div>
        <p className="font-bold text-[0.875rem] text-on-surface leading-none mb-1.5">{item.client}</p>
        <p className="text-[0.75rem] text-on-surface-variant font-medium uppercase tracking-wider">{item.service}</p>
      </div>
    </div>
  )},
  { header: 'Contract Value', accessor: (item: Contract) => (
    <span className="text-[0.875rem] font-bold text-primary">{item.value}</span>
  )},
  { header: 'Start Date', accessor: (item: Contract) => (
    <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{item.startDate}</span>
  )},
  { header: 'End Date', accessor: (item: Contract) => (
    <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{item.endDate}</span>
  )},
  { header: 'Status', accessor: (item: Contract) => (
    <div className="flex items-center gap-2.5">
      {item.status === 'active' && <CheckCircle2 size={16} className="text-primary" />}
      {item.status === 'pending' && <Clock size={16} className="text-primary-container" />}
      {item.status === 'expired' && <AlertCircle size={16} className="text-destructive" />}
      <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${
        item.status === 'active' ? 'text-primary' : 
        item.status === 'pending' ? 'text-primary-container' : 'text-destructive'
      }`}>{item.status}</span>
    </div>
  )},
];

export default function ContractsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">AMC Contracts</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Annual maintenance contract lifecycle ledger</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            <span>Export</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            <span>New AMC</span>
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search contracts..." 
            className="input-ledger w-full pl-12"
          />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer">
            <option>All Statuses</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Expired</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full appearance-none cursor-pointer">
            <option>Sort by: End Date</option>
            <option>Value (High-Low)</option>
            <option>Client Name</option>
          </select>
        </div>
      </div>

      {/* Main Table Section */}
      <DataTable columns={columns} data={contracts} />
    </div>
  );
}
