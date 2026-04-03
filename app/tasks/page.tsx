'use client';

import React from 'react';
import { CheckSquare, Plus, Search, Filter, Clock, ArrowUpRight, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { DataTable } from '@/components/DataTable';

const mockTasks = [
  { id: '1', title: 'Verify TechFlow Server Sync', priority: 'high', dueDate: '2026-04-10', status: 'pending', assigned: 'Admin User' },
  { id: '2', title: 'Follow-up on Global Logistics Renewal', priority: 'medium', dueDate: '2026-04-12', status: 'in-progress', assigned: 'Manager User' },
  { id: '3', title: 'Update Alpha Corp Migration Status', priority: 'low', dueDate: '2026-04-15', status: 'completed', assigned: 'Admin User' },
];

export default function TasksPage() {
  const columns = [
    { header: 'Task / Assignment', accessor: (item: any) => (
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
          <CheckSquare size={18} />
        </div>
        <div>
          <p className="font-bold text-[0.875rem] text-on-surface">{item.title}</p>
          <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest leading-none mt-1">Assigned to: {item.assigned}</p>
        </div>
      </div>
    )},
    { header: 'Due Date', accessor: (item: any) => (
      <div className="flex items-center gap-2">
        <Calendar size={14} className="text-on-surface-variant" />
        <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">{new Date(item.dueDate).toLocaleDateString()}</span>
      </div>
    )},
    { header: 'Status', accessor: (item: any) => (
      <div className="flex items-center gap-2.5">
        {item.status === 'completed' ? <CheckCircle2 size={16} className="text-primary" /> : <Clock size={16} className="text-on-surface-variant opacity-50" />}
        <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.status === 'completed' ? 'text-primary' : 'text-on-surface-variant'}`}>{item.status}</span>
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
          <h1 className="headline-lg text-on-surface tracking-tight font-bold">Tasks & Follow-ups</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2 tracking-tight">Active system task ledger and operational follow-up queue</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/10 h-12">
            <Plus size={18} />
            <span>Create Task Event</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50" />
          <input type="text" placeholder="Search task ledger..." className="input-ledger w-full pl-12 h-12" />
        </div>
        <button className="btn-secondary h-12 flex items-center justify-center gap-2">
          Sync with Calendar <ArrowUpRight size={16} />
        </button>
      </div>

      <DataTable data={mockTasks} columns={columns} />
    </div>
  );
}
