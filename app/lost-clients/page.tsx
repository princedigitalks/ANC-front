'use client';

import React from 'react';
import { UserMinus, TrendingDown, AlertTriangle, ArrowRight, Download, Search, Filter } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

interface LostClient {
  id: string;
  name: string;
  industry: string;
  lostDate: string;
  reason: string;
  lastValue: string;
}

const lostClients: LostClient[] = [
  { id: '1', name: 'TechFlow Solutions', industry: 'Software', lostDate: '2026-01-15', reason: 'Budget Cuts', lastValue: '$2,400' },
  { id: '2', name: 'Global Logistics Ltd', industry: 'Supply Chain', lostDate: '2026-03-10', reason: 'Competitor Switch', lastValue: '$1,200' },
  { id: '3', name: 'Alpha Corp', industry: 'Finance', lostDate: '2025-12-20', reason: 'Acquisition', lastValue: '$5,000' },
  { id: '4', name: 'Creative Studio', industry: 'Design', lostDate: '2026-02-28', reason: 'Project End', lastValue: '$800' },
  { id: '5', name: 'Zion Healthcare', industry: 'Medical', lostDate: '2025-11-01', reason: 'Service Dissatisfaction', lastValue: '$1,500' },
];

const columns = [
  { header: 'Client Name', accessor: (item: LostClient) => (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-md bg-destructive/10 flex items-center justify-center text-destructive">
        <UserMinus size={20} />
      </div>
      <div>
        <p className="font-bold text-[0.875rem] text-on-surface leading-none mb-1.5">{item.name}</p>
        <p className="text-[0.75rem] text-on-surface-variant font-medium uppercase tracking-wider">{item.industry}</p>
      </div>
    </div>
  )},
  { header: 'Lost Date', accessor: (item: LostClient) => (
    <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{item.lostDate}</span>
  )},
  { header: 'Reason for Churn', accessor: (item: LostClient) => (
    <span className="text-[0.875rem] font-medium text-destructive italic">{item.reason}</span>
  )},
  { header: 'Last Contract Value', accessor: (item: LostClient) => (
    <span className="text-[0.875rem] font-bold text-on-surface">{item.lastValue}</span>
  )},
];

export default function LostClientsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Lost Clients</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Churn metrics & historical attrition ledger</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Churn Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card-ledger border-l-4 border-l-destructive">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[0.75rem] text-on-surface-variant uppercase font-bold tracking-widest">Churn Rate (Q1)</h3>
            <TrendingDown size={20} className="text-destructive" />
          </div>
          <p className="text-[2rem] font-bold text-on-surface tracking-tight">4.2%</p>
          <p className="text-[0.625rem] font-bold text-destructive uppercase tracking-wider mt-2">+1.2% vs last quarter</p>
        </div>
        <div className="card-ledger">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[0.75rem] text-on-surface-variant uppercase font-bold tracking-widest">Revenue Lost</h3>
            <AlertTriangle size={20} className="text-primary" />
          </div>
          <p className="text-[2rem] font-bold text-on-surface tracking-tight">$12,450</p>
          <p className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-wider mt-2">Total value of lost AMCs</p>
        </div>
        <div className="card-ledger">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[0.75rem] text-on-surface-variant uppercase font-bold tracking-widest">Primary Reason</h3>
            <ArrowRight size={20} className="text-on-surface-variant" />
          </div>
          <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">Budget Cuts</p>
          <p className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-wider mt-2">35% of total churn</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search lost clients..." 
            className="input-ledger w-full pl-12"
          />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer">
            <option>All Reasons</option>
            <option>Budget Cuts</option>
            <option>Competitor Switch</option>
            <option>Acquisition</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full appearance-none cursor-pointer">
            <option>Sort by: Lost Date</option>
            <option>Value (High-Low)</option>
            <option>Name (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Main Table Section */}
      <DataTable columns={columns} data={lostClients} />
    </div>
  );
}
