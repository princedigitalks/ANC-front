'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download, FileText, CheckCircle2, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { DataTable } from '@/components/DataTable';
import { Modal, ConfirmDialog } from '@/components/Modal';
import { fetchContracts, createContract, updateContract, deleteContract, type Contract } from '@/lib/api/contracts';
import { useAuth } from '@/hooks/useAuth';

const emptyForm: Omit<Contract, 'id' | '_id'> = { client: '', service: '', value: '', startDate: '', endDate: '', status: 'active' };

export default function ContractsPage() {
  const { user, isAdmin, isManager } = useAuth();
  const searchParams = useSearchParams();
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [form, setForm] = useState<Omit<Contract, 'id' | '_id'>>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Contract | null>(null);

  const loadContracts = async () => {
    try {
      setLoading(true);
      const data = await fetchContracts();
      setContracts(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch contracts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContracts();
    
    // Auto-open modal if ?new=true is present
    if (searchParams.get('new') === 'true') {
      openAdd();
    }
  }, [searchParams]);

  const filtered = contracts.filter(c => {
    const matchSearch = c.client.toLowerCase().includes(search.toLowerCase()) || c.service.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All Statuses' || c.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const openAdd = () => { setEditingContract(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (c: Contract) => { setEditingContract(c); setForm({ client: c.client, service: c.service, value: c.value, startDate: new Date(c.startDate).toISOString().split('T')[0], endDate: new Date(c.endDate).toISOString().split('T')[0], status: c.status }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.client.trim()) return;
    try {
      if (editingContract?.id) {
        await updateContract(editingContract.id, form);
      } else {
        await createContract(form);
      }
      setModalOpen(false);
      loadContracts();
    } catch (err: any) {
      alert(err.message || 'Failed to save contract');
    }
  };

  const handleDelete = async () => {
    if (deleteTarget?.id) {
      try {
        await deleteContract(deleteTarget.id);
        setDeleteTarget(null);
        loadContracts();
      } catch (err: any) {
        alert(err.message || 'Failed to delete contract');
      }
    }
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
      <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">
        {new Date(item.startDate).toLocaleDateString()}
      </span>
    )},
    { header: 'End Date', accessor: (item: Contract) => (
      <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">
        {new Date(item.endDate).toLocaleDateString()}
      </span>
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
          {isManager && (
            <button className="btn-primary flex items-center gap-2" onClick={openAdd}>
              <Plus size={18} />
              <span>New AMC</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input type="text" placeholder="Search contracts..." className="input-ledger w-full pl-12 h-12" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 h-12 appearance-none cursor-pointer" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>All Statuses</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Expired</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full h-12 appearance-none cursor-pointer">
            <option>Sort by: End Date</option>
            <option>Value (High-Low)</option>
            <option>Client Name</option>
          </select>
        </div>
      </div>

      <DataTable<Contract> 
        columns={columns} 
        data={filtered} 
        onEdit={isManager ? openEdit : undefined} 
        onDelete={isAdmin ? setDeleteTarget : undefined} 
      />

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
              <input type="date" className="input-ledger w-full" value={form.startDate instanceof Date ? form.startDate.toISOString().split('T')[0] : form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">End Date</label>
              <input type="date" className="input-ledger w-full" value={form.endDate instanceof Date ? form.endDate.toISOString().split('T')[0] : form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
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
