'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download, Loader2, LogIn, LogOut } from 'lucide-react';
import { DataTable } from '@/components/DataTable';
import { Modal, ConfirmDialog } from '@/components/Modal';
import { fetchClients, createClient, updateClient, deleteClient, type Client } from '@/lib/api/clients';
import { useAuth } from '@/hooks/useAuth';
import { login as apiLogin } from '@/lib/api/auth';

const emptyForm: Omit<Client, 'id' | '_id'> = { name: '', industry: '', contact: '', activeAmcs: 0, status: 'active' };

export default function ClientsPage() {
  const { user, login, logout, isAdmin, isManager } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All Industries');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [form, setForm] = useState<Omit<Client, 'id' | '_id'>>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Client | null>(null);

  const loadClients = async () => {
    try {
      setLoading(true);
      const data = await fetchClients();
      setClients(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch clients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, [user]); // Re-fetch when user changes (token might change)

  const filtered = clients.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase());
    const matchIndustry = industryFilter === 'All Industries' || c.industry === industryFilter;
    return matchSearch && matchIndustry;
  });

  const openAdd = () => { setEditingClient(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (client: Client) => { setEditingClient(client); setForm({ name: client.name, industry: client.industry, contact: client.contact, activeAmcs: client.activeAmcs, status: client.status }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.name.trim()) return;
    try {
      if (editingClient?.id) {
        await updateClient(editingClient.id, form);
      } else {
        await createClient(form);
      }
      setModalOpen(false);
      loadClients();
    } catch (err: any) {
      alert(err.message || 'Failed to save client');
    }
  };

  const handleDelete = async () => {
    if (deleteTarget?.id) {
      try {
        await deleteClient(deleteTarget.id);
        setDeleteTarget(null);
        loadClients();
      } catch (err: any) {
        alert(err.message || 'Failed to delete client');
      }
    }
  };

  const columns = [
    { header: 'Client Name', accessor: (item: Client) => (
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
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
        <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[0.7rem] font-bold uppercase tracking-widest">{item.activeAmcs}</span>
      </div>
    ), className: 'text-center' },
    { header: 'Status', accessor: (item: Client) => (
      <div className="flex items-center gap-2.5">
        <div className={`w-2 h-2 rounded-full ${item.status === 'active' ? 'bg-primary' : item.status === 'pending' ? 'bg-primary-container' : 'bg-destructive'}`}></div>
        <span className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface">{item.status}</span>
      </div>
    )},
    { header: 'Last Activity', accessor: (item: Client) => (
      <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">
        {item.lastActivity ? new Date(item.lastActivity).toLocaleDateString() : 'No activity'}
      </span>
    )},
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="headline-lg text-on-surface text-balance">Client Directory</h1>
            {user && (
              <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[0.65rem] font-bold uppercase tracking-widest">
                {user.role}
              </span>
            )}
          </div>
          <p className="text-[0.875rem] text-on-surface-variant font-medium">Manage and monitor your client relationships</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2 h-10" onClick={logout}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
          {isManager && (
            <button className="btn-primary flex items-center gap-2 h-10" onClick={openAdd}>
              <Plus size={18} />
              <span>Add Client</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input type="text" placeholder="Search clients by name, industry..." className="input-ledger w-full pl-12 h-12" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 h-12 appearance-none cursor-pointer" value={industryFilter} onChange={e => setIndustryFilter(e.target.value)}>
            <option>All Industries</option>
            <option>Software</option>
            <option>Finance</option>
            <option>Medical</option>
            <option>Supply Chain</option>
            <option>Design</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full h-12 appearance-none cursor-pointer">
            <option>Sort by: Name (A-Z)</option>
            <option>Recently Active</option>
            <option>AMC Count</option>
          </select>
        </div>
      </div>

      <DataTable<Client> 
        columns={columns} 
        data={filtered} 
        onEdit={isManager ? openEdit : undefined} 
        onDelete={isAdmin ? setDeleteTarget : undefined} 
      />

      {/* Add / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingClient ? 'Edit Client' : 'Add New Client'}>
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Client Name *</label>
              <input className="input-ledger w-full" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Acme Corp" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Industry</label>
              <input className="input-ledger w-full" value={form.industry} onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} placeholder="e.g. Software" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Primary Contact</label>
              <input className="input-ledger w-full" value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} placeholder="e.g. John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Active AMCs</label>
              <input type="number" min={0} className="input-ledger w-full" value={form.activeAmcs} onChange={e => setForm(f => ({ ...f, activeAmcs: Number(e.target.value) }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Status</label>
              <select className="input-ledger w-full appearance-none cursor-pointer" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Client['status'] }))}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} className="btn-primary">{editingClient ? 'Save Changes' : 'Add Client'}</button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Client"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}
