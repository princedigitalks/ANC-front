'use client';

import React, { useState } from 'react';
import { Plus, Search, Filter, Download, Globe, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { DataTable } from '@/components/DataTable';
import { Modal, ConfirmDialog } from '@/components/Modal';

interface Domain {
  id: string;
  name: string;
  client: string;
  registrar: string;
  expiryDate: string;
  status: 'active' | 'expiring' | 'expired';
  daysLeft: number;
}

const initialDomains: Domain[] = [
  { id: '1', name: 'techflow.solutions', client: 'TechFlow Solutions', registrar: 'GoDaddy', expiryDate: '2026-05-15', status: 'active', daysLeft: 45 },
  { id: '2', name: 'global-logistics.com', client: 'Global Logistics Ltd', registrar: 'Namecheap', expiryDate: '2026-04-10', status: 'expiring', daysLeft: 9 },
  { id: '3', name: 'alpha-corp.finance', client: 'Alpha Corp', registrar: 'Google Domains', expiryDate: '2026-08-20', status: 'active', daysLeft: 142 },
  { id: '4', name: 'creative-studio.design', client: 'Creative Studio', registrar: 'Cloudflare', expiryDate: '2026-03-28', status: 'expired', daysLeft: -4 },
  { id: '5', name: 'zion-health.org', client: 'Zion Healthcare', registrar: 'GoDaddy', expiryDate: '2026-12-01', status: 'active', daysLeft: 245 },
];

const emptyForm: Omit<Domain, 'id'> = { name: '', client: '', registrar: '', expiryDate: '', status: 'active', daysLeft: 0 };

export default function DomainsPage() {
  const [domains, setDomains] = useState<Domain[]>(initialDomains);
  const [search, setSearch] = useState('');
  const [registrarFilter, setRegistrarFilter] = useState('All Registrars');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDomain, setEditingDomain] = useState<Domain | null>(null);
  const [form, setForm] = useState<Omit<Domain, 'id'>>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Domain | null>(null);

  const filtered = domains.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.client.toLowerCase().includes(search.toLowerCase());
    const matchRegistrar = registrarFilter === 'All Registrars' || d.registrar === registrarFilter;
    return matchSearch && matchRegistrar;
  });

  const openAdd = () => { setEditingDomain(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (d: Domain) => { setEditingDomain(d); setForm({ name: d.name, client: d.client, registrar: d.registrar, expiryDate: d.expiryDate, status: d.status, daysLeft: d.daysLeft }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.name.trim()) return;
    const daysLeft = form.expiryDate ? Math.ceil((new Date(form.expiryDate).getTime() - Date.now()) / 86400000) : form.daysLeft;
    const status: Domain['status'] = daysLeft < 0 ? 'expired' : daysLeft <= 30 ? 'expiring' : 'active';
    if (editingDomain) {
      setDomains(prev => prev.map(d => d.id === editingDomain.id ? { ...editingDomain, ...form, daysLeft, status } : d));
    } else {
      setDomains(prev => [...prev, { ...form, daysLeft, status, id: Date.now().toString() }]);
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (deleteTarget) setDomains(prev => prev.filter(d => d.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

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
        <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.status === 'active' ? 'text-primary' : item.status === 'expiring' ? 'text-primary-container' : 'text-destructive'}`}>{item.status}</span>
      </div>
    )},
    { header: 'Days Left', accessor: (item: Domain) => (
      <span className={`text-[0.75rem] font-bold uppercase tracking-widest ${item.daysLeft < 10 ? 'text-destructive' : 'text-on-surface-variant'}`}>{item.daysLeft} DAYS</span>
    )},
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Domain Assets</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Managed domain infrastructure ledger</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2"><Download size={18} /><span>Export</span></button>
          <button className="btn-primary flex items-center gap-2" onClick={openAdd}><Plus size={18} /><span>Add Domain</span></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card-ledger">
          <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Total Domains</p>
          <p className="text-[2rem] font-medium tracking-tight text-primary">{domains.length}</p>
        </div>
        <div className="card-ledger">
          <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Expiring Soon</p>
          <p className="text-[2rem] font-medium tracking-tight text-primary-container">{domains.filter(d => d.status === 'expiring').length}</p>
        </div>
        <div className="card-ledger">
          <p className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Expired Assets</p>
          <p className="text-[2rem] font-medium tracking-tight text-destructive">{domains.filter(d => d.status === 'expired').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input type="text" placeholder="Search domains..." className="input-ledger w-full pl-12" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer" value={registrarFilter} onChange={e => setRegistrarFilter(e.target.value)}>
            <option>All Registrars</option>
            <option>GoDaddy</option>
            <option>Namecheap</option>
            <option>Cloudflare</option>
            <option>Google Domains</option>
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

      <DataTable columns={columns} data={filtered} onEdit={openEdit} onDelete={setDeleteTarget} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingDomain ? 'Edit Domain' : 'Add New Domain'} size="lg">
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Domain Name *</label>
              <input className="input-ledger w-full" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Client</label>
              <input className="input-ledger w-full" value={form.client} onChange={e => setForm(f => ({ ...f, client: e.target.value }))} placeholder="e.g. TechFlow Solutions" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Registrar</label>
              <input className="input-ledger w-full" value={form.registrar} onChange={e => setForm(f => ({ ...f, registrar: e.target.value }))} placeholder="e.g. GoDaddy" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Expiry Date</label>
              <input type="date" className="input-ledger w-full" value={form.expiryDate} onChange={e => setForm(f => ({ ...f, expiryDate: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Status</label>
              <select className="input-ledger w-full appearance-none cursor-pointer" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Domain['status'] }))}>
                <option value="active">Active</option>
                <option value="expiring">Expiring</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} className="btn-primary">{editingDomain ? 'Save Changes' : 'Add Domain'}</button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Domain"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}
