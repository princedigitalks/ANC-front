'use client';

import React from 'react';
import { Calendar, RefreshCw, ArrowRight, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const renewals = [
  { id: 1, client: 'TechFlow Solutions', type: 'AMC', item: 'Server Maintenance', date: '2026-04-15', status: 'pending', value: '$2,400' },
  { id: 2, client: 'Global Logistics Ltd', type: 'Domain', item: 'global-logistics.com', date: '2026-04-10', status: 'urgent', value: '$15' },
  { id: 3, client: 'Alpha Corp', type: 'AMC', item: 'Managed IT Support', date: '2026-05-01', status: 'upcoming', value: '$5,000' },
  { id: 4, client: 'Creative Studio', type: 'Domain', item: 'creative-studio.design', date: '2026-03-28', status: 'overdue', value: '$20' },
];

export default function RenewalsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Renewals</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Upcoming expirations & renewal pipeline</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-primary flex items-center gap-2">
            <RefreshCw size={18} />
            <span>Bulk Process</span>
          </button>
        </div>
      </div>

      {/* Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Timeline Column: Overdue */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[0.75rem] font-bold uppercase tracking-widest text-destructive">Overdue</h3>
            <span className="px-2.5 py-1 rounded-full bg-destructive/10 text-destructive text-[0.625rem] font-bold">1</span>
          </div>
          <div className="space-y-4">
            {renewals.filter(r => r.status === 'overdue').map(r => (
              <RenewalCard key={r.id} renewal={r} />
            ))}
          </div>
        </div>

        {/* Timeline Column: Urgent (Next 7 Days) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[0.75rem] font-bold uppercase tracking-widest text-primary-container">Urgent (7d)</h3>
            <span className="px-2.5 py-1 rounded-full bg-primary-container/10 text-primary-container text-[0.625rem] font-bold">1</span>
          </div>
          <div className="space-y-4">
            {renewals.filter(r => r.status === 'urgent').map(r => (
              <RenewalCard key={r.id} renewal={r} />
            ))}
          </div>
        </div>

        {/* Timeline Column: Pending (Next 30 Days) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[0.75rem] font-bold uppercase tracking-widest text-primary">Pending (30d)</h3>
            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[0.625rem] font-bold">1</span>
          </div>
          <div className="space-y-4">
            {renewals.filter(r => r.status === 'pending').map(r => (
              <RenewalCard key={r.id} renewal={r} />
            ))}
          </div>
        </div>

        {/* Timeline Column: Upcoming */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant">Upcoming</h3>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[0.625rem] font-bold">1</span>
          </div>
          <div className="space-y-4">
            {renewals.filter(r => r.status === 'upcoming').map(r => (
              <RenewalCard key={r.id} renewal={r} />
            ))}
          </div>
        </div>
      </div>

      {/* Summary Ledger */}
      <div className="card-ledger">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div>
            <h3 className="text-[1.25rem] font-bold text-on-surface tracking-tight">Pipeline Summary</h3>
            <p className="text-[0.875rem] text-on-surface-variant font-medium mt-1">Overall health of your renewal pipeline</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-widest mb-1.5">Total Pipeline Value</p>
            <p className="text-[2rem] font-bold text-on-surface tracking-tight">$7,435.00</p>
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
    </div>
  );
}

function RenewalCard({ renewal }: { renewal: any }) {
  return (
    <div className="card-ledger p-5 bg-surface-container-lowest hover:bg-surface-bright transition-all group border-l-4 border-l-transparent hover:border-l-primary">
      <div className="flex items-start justify-between mb-5">
        <div className={`p-2.5 rounded-lg ${
          renewal.status === 'overdue' ? 'bg-destructive/10 text-destructive' : 
          renewal.status === 'urgent' ? 'bg-primary-container/10 text-primary-container' : 'bg-primary/10 text-primary'
        }`}>
          {renewal.type === 'AMC' ? <RefreshCw size={18} /> : <Calendar size={18} />}
        </div>
        <span className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">{renewal.date}</span>
      </div>
      <div>
        <h4 className="text-[0.875rem] font-bold text-on-surface group-hover:text-primary transition-colors leading-tight mb-2">{renewal.client}</h4>
        <p className="text-[0.75rem] text-on-surface-variant font-medium truncate">{renewal.item}</p>
      </div>
      <div className="mt-5 pt-5 border-t border-surface-container-high flex items-center justify-between">
        <span className="text-[0.875rem] font-bold text-on-surface">{renewal.value}</span>
        <button className="text-[0.75rem] font-bold text-primary hover:text-primary/80 flex items-center gap-1.5 transition-colors uppercase tracking-widest">
          Process <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
