'use client';

import React from 'react';
import { Settings, User, Shield, Bell, Globe, Save, HelpCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface tracking-tight font-bold">System Settings</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2 tracking-tight">Configure your architectural management environment</p>
        </div>
        <button className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/10 h-12">
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="space-y-1">
          {[
            { name: 'Profile', icon: User, active: true },
            { name: 'Security', icon: Shield },
            { name: 'Notifications', icon: Bell },
            { name: 'Localization', icon: Globe },
            { name: 'System Info', icon: HelpCircle },
          ].map(item => (
            <button 
              key={item.name} 
              className={`w-full flex items-center gap-3 px-4 py-3 text-[0.8125rem] font-bold uppercase tracking-widest rounded-xl transition-all ${item.active ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-bright'}`}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
            </button>
          ))}
        </aside>

        <div className="md:col-span-3 space-y-8">
          <section className="card-ledger">
             <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-8 flex items-center gap-3">
               <User size={16} className="text-primary" />
               Profile Configuration
             </h3>
             <div className="space-y-6">
               <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Display Name</label>
                   <input className="input-ledger w-full h-12" value={user?.name || ''} readOnly />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Email Identity</label>
                   <input className="input-ledger w-full h-12" value={user?.email || ''} readOnly />
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Access Role</label>
                 <div className="h-12 px-4 rounded-xl bg-surface-container-high/50 border border-outline-variant/10 flex items-center text-primary font-bold uppercase tracking-widest text-[0.75rem]">
                   {user?.role || 'Guest'}
                 </div>
               </div>
             </div>
          </section>

          <section className="card-ledger">
             <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-8 flex items-center gap-3">
               <Shield size={16} className="text-destructive" />
               Security Preferences
             </h3>
             <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-high/20 border border-outline-variant/5 group hover:bg-surface-bright transition-all cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-on-surface tracking-tight">Two-Factor Authentication</p>
                    <p className="text-[0.75rem] text-on-surface-variant mt-1">Enhance your session integrity with 2FA</p>
                  </div>
                  <div className="w-10 h-6 bg-surface-container-high rounded-full p-1 group-hover:bg-primary/20 transition-all">
                    <div className="w-4 h-4 bg-on-surface-variant rounded-full" />
                  </div>
                </div>
                <button className="text-[0.75rem] font-bold text-primary uppercase tracking-widest flex items-center gap-2 hover:underline pt-4">
                   Change System Password <ArrowLeft size={16} className="rotate-180" />
                </button>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
