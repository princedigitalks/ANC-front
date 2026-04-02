'use client';

import React from 'react';
import { Plus, Search, Filter, Download } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

interface Client {
  id: string;
  name: string;
  industry: string;
  contact: string;
  activeAmcs: number;
  status: 'active' | 'inactive' | 'pending';
  lastActivity: string;
}

const clients: Client[] = [
  { id: '1', name: 'TechFlow Solutions', industry: 'Software', contact: 'Sarah Miller', activeAmcs: 2, status: 'active', lastActivity: '2h ago' },
  { id: '2', name: 'Global Logistics Ltd', industry: 'Supply Chain', contact: 'Mark Thompson', activeAmcs: 1, status: 'active', lastActivity: '1d ago' },
  { id: '3', name: 'Alpha Corp', industry: 'Finance', contact: 'David Chen', activeAmcs: 3, status: 'active', lastActivity: '3h ago' },
  { id: '4', name: 'Creative Studio', industry: 'Design', contact: 'Emma Wilson', activeAmcs: 0, status: 'pending', lastActivity: '5d ago' },
  { id: '5', name: 'Zion Healthcare', industry: 'Medical', contact: 'James Lee', activeAmcs: 1, status: 'inactive', lastActivity: '2w ago' },
];

const columns = [
  { header: 'Client Name', accessor: (item: Client) => (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shadow-none">
        {item.name.substring(0, 2).toUpperCase()}
      </div>
      <div>
        <p className="font-bold text-[0.875rem] text-on-surface leading-none mb-1.5">{item.name}</p>
        <p className="text-[0.75rem] text-on-surface-variant font-medium uppercase tracking-wider">{item.industry}</p>
      </div>
    </div>
  )},
  { header: 'Primary Contact', accessor: (item: Client) => (
    <span className="text-[0.875rem] font-medium text-on-surface">{item.contact}</span>
  )},
  { header: 'Active AMCs', accessor: (item: Client) => (
    <div className="flex justify-center">
      <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[0.7rem] font-bold uppercase tracking-widest">
        {item.activeAmcs}
      </span>
    </div>
  ), className: 'text-center' },
  { header: 'Status', accessor: (item: Client) => (
    <div className="flex items-center gap-2.5">
      <div className={`w-2 h-2 rounded-full ${
        item.status === 'active' ? 'bg-primary' : 
        item.status === 'pending' ? 'bg-primary-container' : 'bg-destructive'
      }`}></div>
      <span className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface">{item.status}</span>
    </div>
  )},
  { header: 'Last Activity', accessor: (item: Client) => (
    <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{item.lastActivity}</span>
  )},
];

export default function ClientsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Client Directory</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Manage and monitor your client relationships</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            <span>Export</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            <span>Add Client</span>
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search clients by name, industry..." 
            className="input-ledger w-full pl-12"
          />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer">
            <option>All Industries</option>
            <option>Software</option>
            <option>Finance</option>
            <option>Medical</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full appearance-none cursor-pointer">
            <option>Sort by: Name (A-Z)</option>
            <option>Recently Active</option>
            <option>AMC Count</option>
          </select>
        </div>
      </div>

      {/* Main Table Section */}
      <DataTable columns={columns} data={clients} />
    </div>
  );
}
