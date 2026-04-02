'use client';

import React from 'react';
import { Plus, Search, Filter, Download, Globe, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

interface Domain {
  id: string;
  name: string;
  client: string;
  registrar: string;
  expiryDate: string;
  status: 'active' | 'expiring' | 'expired';
  daysLeft: number;
}

const domains: Domain[] = [
  { id: '1', name: 'techflow.solutions', client: 'TechFlow Solutions', registrar: 'GoDaddy', expiryDate: '2026-05-15', status: 'active', daysLeft: 45 },
  { id: '2', name: 'global-logistics.com', client: 'Global Logistics Ltd', registrar: 'Namecheap', expiryDate: '2026-04-10', status: 'expiring', daysLeft: 9 },
  { id: '3', name: 'alpha-corp.finance', client: 'Alpha Corp', registrar: 'Google Domains', expiryDate: '2026-08-20', status: 'active', daysLeft: 142 },
  { id: '4', name: 'creative-studio.design', client: 'Creative Studio', registrar: 'Cloudflare', expiryDate: '2026-03-28', status: 'expired', daysLeft: -4 },
  { id: '5', name: 'zion-health.org', client: 'Zion Healthcare', registrar: 'GoDaddy', expiryDate: '2026-12-01', status: 'active', daysLeft: 245 },
];

const columns = [
  { header: 'Domain Name', accessor: (item: Domain) => (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-md bg-surface-container-low flex items-center justify-center text-on-surface-variant">
        <Globe size={20} />
      </div>
      <div>
        <p className="font-bold text-[0.875rem] text-on-surface leading-none mb-1.5">{item.name}</p>
        <p className="text-[0.75rem] text-on-surface-variant font-medium uppercase tracking-wider">{item.registrar}</p>
      </div>
    </div>
  )},
  { header: 'Client', accessor: (item: Domain) => (
    <span className="text-[0.875rem] font-medium text-on-surface">{item.client}</span>
  )},
  { header: 'Expiry Date', accessor: (item: Domain) => (
    <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{item.expiryDate}</span>
  )},
  { header: 'Status', accessor: (item: Domain) => (
    <div className="flex items-center gap-2.5">
      {item.status === 'active' && <CheckCircle2 size={16} className="text-primary" />}
      {item.status === 'expiring' && <Clock size={16} className="text-primary-container" />}
      {item.status === 'expired' && <AlertCircle size={16} className="text-destructive" />}
      <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${
        item.status === 'active' ? 'text-primary' : 
        item.status === 'expiring' ? 'text-primary-container' : 'text-destructive'
      }`}>{item.status}</span>
    </div>
  )},
  { header: 'Days Left', accessor: (item: Domain) => (
    <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${
      item.daysLeft < 10 ? 'text-destructive' : 'text-on-surface-variant'
    }`}>{item.daysLeft} DAYS</span>
  )},
];

export default function DomainsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Domain Assets</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Managed domain infrastructure ledger</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            <span>Export</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            <span>Add Domain</span>
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card-ledger">
          <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Total Domains</p>
          <p className="text-[2rem] font-medium tracking-tight text-primary">142</p>
        </div>
        <div className="card-ledger">
          <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Expiring Soon</p>
          <p className="text-[2rem] font-medium tracking-tight text-primary-container">5</p>
        </div>
        <div className="card-ledger">
          <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Expired Assets</p>
          <p className="text-[2rem] font-medium tracking-tight text-destructive">2</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search domains..." 
            className="input-ledger w-full pl-12"
          />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer">
            <option>All Registrars</option>
            <option>GoDaddy</option>
            <option>Namecheap</option>
            <option>Cloudflare</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full appearance-none cursor-pointer">
            <option>Sort by: Expiry Date</option>
            <option>Name (A-Z)</option>
            <option>Client Name</option>
          </select>
        </div>
      </div>

      {/* Main Table Section */}
      <DataTable columns={columns} data={domains} />
    </div>
  );
}
