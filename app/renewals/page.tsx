'use client';

import React, { useState } from 'react';
import { Calendar, RefreshCw, ArrowRight, Plus, Trash2 } from 'lucide-react';
import { Modal, ConfirmDialog } from '@/components/Modal';

interface Renewal {
  id: number;
  client: string;
  type: 'AMC' | 'Domain';
  item: string;
  date: string;
  status: 'overdue' | 'urgent' | 'pending' | 'upcoming';
  value: string;
}

const initialRenewals: Renewal[] = [
  { id: 1, client: 'TechFlow Solutions', type: 'AMC', item: 'Server Maintenance', date: '2026-04-15', status: 'pending', value: '$2,400' },
  { id: 2, client: 'Global Logistics Ltd', type: 'Domain', item: 'global-logistics.com', date: '2026-04-10', status: 'urgent', value: '$15' },
  { id: 3, client: 'Alpha Corp', type: 'AMC', item: 'Managed IT Support', date: '2026-05-01', status: 'upcoming', value: '$5,000' },
  { id: 4, client: 'Creative Studio', type: 'Domain', item: 'creative-studio.design', date: '2026-03-28', status: 'overdue', value: '$20' },
];

const emptyForm: Omit<Renewal, 'id'> = { client: '', type: 'AMC', item: '', date: '', status: 'upcoming', value: '' };

const columns: { key: Renewal['status']; label: string; color: string; bg: string }[] = [
  { key: 'overdue', label: 'Overdue', color: 'text-destructive', bg: 'bg-destructive/10 text-destructive' },
  { key: 'urgent', label: 'Urgent (7d)', color: 'text-primary-container', bg: 'bg-primary-container/10 text-primary-container' },
  { key: 'pending', label: 'Pending (30d)', color: 'text-primary', bg: 'bg-primary/10 text-primary' },
  { key: 'upcoming', label: 'Upcoming', color: 'text-on-surface-variant', bg: 'bg-surface-container-high text-on-surface-variant' },
];

export default function RenewalsPage() {
  const [renewals, setRenewals] = useState<Renewal[]>(initialRenewals);
  const [deleteTarget, setDeleteTarget] = useState<Renewal | null>(null);
  const [processTarget, setProcessTarget] = useState<Renewal | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<Renewal, 'id'>>(emptyForm);

  const handleProcess = () => {
    if (processTarget) setRenewals(prev => prev.filter(r => r.id !== processTarget.id));
    setProcessTarget(null);
  };

  const handleDelete = () => {
    if (deleteTarget) setRenewals(prev => prev.filter(r => r.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleAdd = () => {
    if (!form.client.trim()) return;
    setRenewals(prev => [...prev, { ...form, id: Date.now() }]);
    setAddModalOpen(false);
    setForm(emptyForm);
  };

  const totalValue = renewals.reduce((sum, r) => sum + parseFloat(r.value.replace(/[$,]/g, '') || '0'), 0);

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Renewals</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Upcoming expirations & renewal pipeline</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2" onClick={() => { setForm(emptyForm); setAddModalOpen(true); }}>
            <Plus size={18} /><span>Add Renewal</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <RefreshCw size={18} /><span>Bulk Process</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {columns.map(col => {
          const items = renewals.filter(r => r.status === col.key);
          return (
            <div key={col.key} className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className={`text-[0.75rem] font-bold uppercase tracking-widest ${col.color}`}>{col.label}</h3>
                <span className={`px-2.5 py-1 rounded-full text-[0.625rem] font-bold ${col.bg}`}>{items.length}</span>
              </div>
              <div className="space-y-4">
                {items.map(r => (
                  <RenewalCard key={r.id} renewal={r} onProcess={() => setProcessTarget(r)} onDelete={() => setDeleteTarget(r)} />
                ))}
                {items.length === 0 && (
                  <div className="card-ledger p-5 text-center text-[0.75rem] text-on-surface-variant">None</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card-ledger">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div>
            <h3 className="text-[1.25rem] font-bold text-on-surface tracking-tight">Pipeline Summary</h3>
            <p className="text-[0.875rem] text-on-surface-variant font-medium mt-1">Overall health of your renewal pipeline</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-widest mb-1.5">Total Pipeline Value</p>
            <p className="text-[2rem] font-bold text-on-surface tracking-tight">${totalValue.toLocaleString()}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl bg-surface-container-low">
            <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-widest mb-4">Success Rate</p>
            <div className="flex items-baseline gap-2.5">
              <p className="text-[2rem] font-bold text-primary tracking-tight">98.2%</p>
              <p className="text-[0.625rem] font-bold text-primary uppercase tracking-wider">+1.2%</p>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-low">
            <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-widest mb-4">Avg. Renewal Time</p>
            <div className="flex items-baseline gap-2.5">
              <p className="text-[2rem] font-bold text-on-surface tracking-tight">12 Days</p>
              <p className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-wider">Before exp.</p>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-low">
            <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-widest mb-4">Churn Risk</p>
            <div className="flex items-baseline gap-2.5">
              <p className="text-[2rem] font-bold text-destructive tracking-tight">1.8%</p>
              <p className="text-[0.625rem] font-bold text-destructive uppercase tracking-wider">Projected</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Renewal Modal */}
      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add Renewal" size="lg">
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Client *</label>
              <input className="input-ledger w-full" value={form.client} onChange={e => setForm(f => ({ ...f, client: e.target.value }))} placeholder="e.g. TechFlow Solutions" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Type</label>
              <select className="input-ledger w-full appearance-none cursor-pointer" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as Renewal['type'] }))}>
                <option value="AMC">AMC</option>
                <option value="Domain">Domain</option>
              </select>
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Item / Service</label>
              <input className="input-ledger w-full" value={form.item} onChange={e => setForm(f => ({ ...f, item: e.target.value }))} placeholder="e.g. Server Maintenance" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Renewal Date</label>
              <input type="date" className="input-ledger w-full" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Value</label>
              <input className="input-ledger w-full" value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} placeholder="e.g. $2,400" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Status</label>
              <select className="input-ledger w-full appearance-none cursor-pointer" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Renewal['status'] }))}>
                <option value="overdue">Overdue</option>
                <option value="urgent">Urgent</option>
                <option value="pending">Pending</option>
                <option value="upcoming">Upcoming</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setAddModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleAdd} className="btn-primary">Add Renewal</button>
          </div>
        </div>
      </Modal>

      {/* Process Confirm */}
      <Modal isOpen={!!processTarget} onClose={() => setProcessTarget(null)} title="Process Renewal" size="sm">
        <p className="text-[0.875rem] text-on-surface-variant mb-6">
          Mark the renewal for <strong className="text-on-surface">{processTarget?.client}</strong> ({processTarget?.item}) as processed and remove from pipeline?
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setProcessTarget(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleProcess} className="btn-primary flex items-center gap-2">
            <RefreshCw size={16} /> Mark Processed
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Renewal"
        message={`Are you sure you want to delete the renewal for "${deleteTarget?.client}"?`}
      />
    </div>
  );
}

function RenewalCard({ renewal, onProcess, onDelete }: { renewal: Renewal; onProcess: () => void; onDelete: () => void }) {
  return (
    <div className="card-ledger p-5 bg-surface-container-lowest hover:bg-surface-bright transition-all group border-l-4 border-l-transparent hover:border-l-primary">
      <div className="flex items-start justify-between mb-5">
        <div className={`p-2.5 rounded-lg ${renewal.status === 'overdue' ? 'bg-destructive/10 text-destructive' : renewal.status === 'urgent' ? 'bg-primary-container/10 text-primary-container' : 'bg-primary/10 text-primary'}`}>
          {renewal.type === 'AMC' ? <RefreshCw size={18} /> : <Calendar size={18} />}
        </div>
        <div className="flex items-center gap-1">
          <button onClick={onDelete} className="p-1.5 text-on-surface-variant hover:text-destructive hover:bg-destructive/10 rounded-md transition-all" title="Delete">
            <Trash2 size={14} />
          </button>
          <span className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">{renewal.date}</span>
        </div>
      </div>
      <div>
        <h4 className="text-[0.875rem] font-bold text-on-surface group-hover:text-primary transition-colors leading-tight mb-2">{renewal.client}</h4>
        <p className="text-[0.75rem] text-on-surface-variant font-medium truncate">{renewal.item}</p>
      </div>
      <div className="mt-5 pt-5 border-t border-surface-container-high flex items-center justify-between">
        <span className="text-[0.875rem] font-bold text-on-surface">{renewal.value}</span>
        <button onClick={onProcess} className="text-[0.75rem] font-bold text-primary hover:text-primary/80 flex items-center gap-1.5 transition-colors uppercase tracking-widest">
          Process <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
