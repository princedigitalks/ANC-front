'use client';

import React, { useState } from 'react';
import { Plus, Search, Filter, Download, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { DataTable } from '@/components/DataTable';
import { Modal, ConfirmDialog } from '@/components/Modal';

interface Contract {
  id: string;
  client: string;
  service: string;
  value: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'pending' | 'expired';
}

const initialContracts: Contract[] = [
  { id: '1', client: 'TechFlow Solutions', service: 'Server Maintenance', value: '$2,400', startDate: '2025-01-01', endDate: '2026-01-01', status: 'active' },
  { id: '2', client: 'Global Logistics Ltd', service: 'Security Suite', value: '$1,200', startDate: '2025-03-15', endDate: '2026-03-15', status: 'active' },
  { id: '3', client: 'Alpha Corp', service: 'Managed IT Support', value: '$5,000', startDate: '2025-06-01', endDate: '2026-06-01', status: 'active' },
  { id: '4', client: 'Creative Studio', service: 'Cloud Hosting', value: '$800', startDate: '2025-02-10', endDate: '2026-02-10', status: 'expired' },
  { id: '5', client: 'Zion Healthcare', service: 'Backup & Recovery', value: '$1,500', startDate: '2025-09-01', endDate: '2026-09-01', status: 'active' },
];

const emptyForm: Omit<Contract, 'id'> = { client: '', service: '', value: '', startDate: '', endDate: '', status: 'active' };

export default function ContractsPage() {
  const [contracts, setContracts] = useState<Contract[]>(initialContracts);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [form, setForm] = useState<Omit<Contract, 'id'>>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Contract | null>(null);

  const filtered = contracts.filter(c => {
    const matchSearch = c.client.toLowerCase().includes(search.toLowerCase()) || c.service.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All Statuses' || c.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const openAdd = () => { setEditingContract(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (c: Contract) => { setEditingContract(c); setForm({ client: c.client, service: c.service, value: c.value, startDate: c.startDate, endDate: c.endDate, status: c.status }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.client.trim()) return;
    if (editingContract) {
      setContracts(prev => prev.map(c => c.id === editingContract.id ? { ...editingContract, ...form } : c));
    } else {
      setContracts(prev => [...prev, { ...form, id: Date.now().toString() }]);
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (deleteTarget) setContracts(prev => prev.filter(c => c.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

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
        <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.status === 'active' ? 'text-primary' : item.status === 'pending' ? 'text-primary-container' : 'text-destructive'}`}>{item.status}</span>
      </div>
    )},
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">AMC Contracts</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Annual maintenance contract lifecycle ledger</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2"><Download size={18} /><span>Export</span></button>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><Plus size={18} /><span>New AMC</span></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input type="text" placeholder="Search contracts..." className="input-ledger w-full pl-12" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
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

      <DataTable columns={columns} data={filtered} onEdit={openEdit} onDelete={setDeleteTarget} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingContract ? 'Edit Contract' : 'New AMC Contract'} size="lg">
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Client Name *</label>
              <input className="input-ledger w-full" value={form.client} onChange={e => setForm(f => ({ ...f, client: e.target.value }))} placeholder="e.g. TechFlow Solutions" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Service</label>
              <input className="input-ledger w-full" value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))} placeholder="e.g. Server Maintenance" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Contract Value</label>
              <input className="input-ledger w-full" value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} placeholder="e.g. $2,400" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Status</label>
              <select className="input-ledger w-full appearance-none cursor-pointer" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Contract['status'] }))}>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Start Date</label>
              <input type="date" className="input-ledger w-full" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">End Date</label>
              <input type="date" className="input-ledger w-full" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} className="btn-primary">{editingContract ? 'Save Changes' : 'Create Contract'}</button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Contract"
        message={`Are you sure you want to delete the contract for "${deleteTarget?.client}"? This action cannot be undone.`}
      />
    </div>
  );
}
