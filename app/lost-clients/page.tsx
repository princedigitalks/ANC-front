'use client';

import React, { useState } from 'react';
import { UserMinus, TrendingDown, AlertTriangle, ArrowRight, Download, Search, Filter, UserPlus } from 'lucide-react';
import { DataTable } from '@/components/DataTable';
import { Modal, ConfirmDialog } from '@/components/Modal';

interface LostClient {
  id: string;
  name: string;
  industry: string;
  lostDate: string;
  reason: string;
  lastValue: string;
}

const initialLostClients: LostClient[] = [
  { id: '1', name: 'TechFlow Solutions', industry: 'Software', lostDate: '2026-01-15', reason: 'Budget Cuts', lastValue: '$2,400' },
  { id: '2', name: 'Global Logistics Ltd', industry: 'Supply Chain', lostDate: '2026-03-10', reason: 'Competitor Switch', lastValue: '$1,200' },
  { id: '3', name: 'Alpha Corp', industry: 'Finance', lostDate: '2025-12-20', reason: 'Acquisition', lastValue: '$5,000' },
  { id: '4', name: 'Creative Studio', industry: 'Design', lostDate: '2026-02-28', reason: 'Project End', lastValue: '$800' },
  { id: '5', name: 'Zion Healthcare', industry: 'Medical', lostDate: '2025-11-01', reason: 'Service Dissatisfaction', lastValue: '$1,500' },
];

const emptyForm: Omit<LostClient, 'id'> = { name: '', industry: '', lostDate: '', reason: '', lastValue: '' };

export default function LostClientsPage() {
  const [lostClients, setLostClients] = useState<LostClient[]>(initialLostClients);
  const [search, setSearch] = useState('');
  const [reasonFilter, setReasonFilter] = useState('All Reasons');
  const [deleteTarget, setDeleteTarget] = useState<LostClient | null>(null);
  const [reengageTarget, setReengageTarget] = useState<LostClient | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<LostClient, 'id'>>(emptyForm);

  const filtered = lostClients.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase());
    const matchReason = reasonFilter === 'All Reasons' || c.reason === reasonFilter;
    return matchSearch && matchReason;
  });

  const handleDelete = () => {
    if (deleteTarget) setLostClients(prev => prev.filter(c => c.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleReengage = () => {
    if (reengageTarget) setLostClients(prev => prev.filter(c => c.id !== reengageTarget.id));
    setReengageTarget(null);
  };

  const handleAdd = () => {
    if (!form.name.trim()) return;
    setLostClients(prev => [...prev, { ...form, id: Date.now().toString() }]);
    setAddModalOpen(false);
    setForm(emptyForm);
  };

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
    { header: 'Re-engage', accessor: (item: LostClient) => (
      <button
        onClick={(e) => { e.stopPropagation(); setReengageTarget(item); }}
        className="flex items-center gap-1.5 text-[0.75rem] font-bold text-primary hover:text-primary/80 uppercase tracking-widest transition-colors"
      >
        <UserPlus size={14} /> Re-engage
      </button>
    )},
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Lost Clients</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Churn metrics & historical attrition ledger</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2"><Download size={18} /><span>Export Report</span></button>
          <button className="btn-primary flex items-center gap-2" onClick={() => { setForm(emptyForm); setAddModalOpen(true); }}>
            <UserMinus size={18} /><span>Log Lost Client</span>
          </button>
        </div>
      </div>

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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input type="text" placeholder="Search lost clients..." className="input-ledger w-full pl-12" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer" value={reasonFilter} onChange={e => setReasonFilter(e.target.value)}>
            <option>All Reasons</option>
            <option>Budget Cuts</option>
            <option>Competitor Switch</option>
            <option>Acquisition</option>
            <option>Project End</option>
            <option>Service Dissatisfaction</option>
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

      <DataTable columns={columns} data={filtered} onDelete={setDeleteTarget} />

      {/* Log Lost Client Modal */}
      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Log Lost Client">
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Client Name *</label>
              <input className="input-ledger w-full" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Acme Corp" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Industry</label>
              <input className="input-ledger w-full" value={form.industry} onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} placeholder="e.g. Finance" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Lost Date</label>
              <input type="date" className="input-ledger w-full" value={form.lostDate} onChange={e => setForm(f => ({ ...f, lostDate: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Reason for Churn</label>
              <input className="input-ledger w-full" value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="e.g. Budget Cuts" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Last Contract Value</label>
              <input className="input-ledger w-full" value={form.lastValue} onChange={e => setForm(f => ({ ...f, lastValue: e.target.value }))} placeholder="e.g. $2,400" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setAddModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleAdd} className="btn-primary">Log Client</button>
          </div>
        </div>
      </Modal>

      {/* Re-engage Confirm */}
      <Modal isOpen={!!reengageTarget} onClose={() => setReengageTarget(null)} title="Re-engage Client" size="sm">
        <p className="text-[0.875rem] text-on-surface-variant mb-6">
          Move <strong className="text-on-surface">{reengageTarget?.name}</strong> back to active clients and remove from lost clients list?
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setReengageTarget(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleReengage} className="btn-primary flex items-center gap-2">
            <UserPlus size={16} /> Re-engage
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Remove Record"
        message={`Are you sure you want to permanently remove "${deleteTarget?.name}" from the lost clients ledger?`}
      />
    </div>
  );
}
