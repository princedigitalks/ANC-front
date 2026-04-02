'use client';

import React from 'react';
import { Settings, Shield, CreditCard, Building2, Bell, Globe, User, Save, RefreshCw } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Settings</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Manage your workspace & preferences</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw size={18} />
            <span>Reset</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Save size={18} />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Navigation Sidebar */}
        <div className="space-y-2 lg:col-span-1">
          <button className="w-full flex items-center gap-4 px-5 py-3 text-[0.875rem] font-bold rounded-full bg-surface-container-lowest text-primary shadow-sm transition-all">
            <Building2 size={20} />
            <span>Company Profile</span>
          </button>
          <button className="w-full flex items-center gap-4 px-5 py-3 text-[0.875rem] font-bold rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all">
            <Shield size={20} />
            <span>Roles & Permissions</span>
          </button>
          <button className="w-full flex items-center gap-4 px-5 py-3 text-[0.875rem] font-bold rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all">
            <CreditCard size={20} />
            <span>Billing</span>
          </button>
          <button className="w-full flex items-center gap-4 px-5 py-3 text-[0.875rem] font-bold rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all">
            <Bell size={20} />
            <span>Notifications</span>
          </button>
          <button className="w-full flex items-center gap-4 px-5 py-3 text-[0.875rem] font-bold rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all">
            <Globe size={20} />
            <span>Regional</span>
          </button>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Company Profile Section */}
          <div className="card-ledger">
            <div className="flex items-center gap-3 mb-8">
              <Building2 size={22} className="text-primary" />
              <h3 className="text-[1.125rem] font-bold text-on-surface tracking-tight">Company Profile</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Company Name</label>
                <input 
                  type="text" 
                  defaultValue="The Architectural Ledger" 
                  className="input-ledger w-full h-12"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Tax ID / VAT Number</label>
                <input 
                  type="text" 
                  defaultValue="VAT-987654321" 
                  className="input-ledger w-full h-12"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Primary Email</label>
                <input 
                  type="email" 
                  defaultValue="admin@ledger.arch" 
                  className="input-ledger w-full h-12"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Phone Number</label>
                <input 
                  type="text" 
                  defaultValue="+1 (555) 000-1234" 
                  className="input-ledger w-full h-12"
                />
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">Office Address</label>
                <textarea 
                  rows={3}
                  defaultValue="123 Architecture Blvd, Suite 400, Design District, NY 10001" 
                  className="input-ledger w-full py-4 resize-none"
                />
              </div>
            </div>
          </div>

          {/* System Preferences Section */}
          <div className="card-ledger">
            <div className="flex items-center gap-3 mb-8">
              <Settings size={22} className="text-primary" />
              <h3 className="text-[1.125rem] font-bold text-on-surface tracking-tight">System Preferences</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-6 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="text-[0.875rem] font-bold text-on-surface tracking-tight">Automatic Renewal Processing</p>
                  <p className="text-[0.75rem] text-on-surface-variant mt-1 font-medium">Automatically generate renewal tasks 30 days before expiration</p>
                </div>
                <button className="w-12 h-7 rounded-full bg-primary flex items-center justify-end px-1.5 transition-all">
                  <div className="w-4.5 h-4.5 rounded-full bg-white shadow-sm"></div>
                </button>
              </div>
              <div className="flex items-center justify-between p-6 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="text-[0.875rem] font-bold text-on-surface tracking-tight">Client Portal Access</p>
                  <p className="text-[0.75rem] text-on-surface-variant mt-1 font-medium">Allow clients to view their own AMC and Domain assets</p>
                </div>
                <button className="w-12 h-7 rounded-full bg-on-surface-variant/20 flex items-center justify-start px-1.5 transition-all">
                  <div className="w-4.5 h-4.5 rounded-full bg-white shadow-sm"></div>
                </button>
              </div>
              <div className="flex items-center justify-between p-6 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="text-[0.875rem] font-bold text-on-surface tracking-tight">Weekly Performance Reports</p>
                  <p className="text-[0.75rem] text-on-surface-variant mt-1 font-medium">Email automated performance summaries to administrators</p>
                </div>
                <button className="w-12 h-7 rounded-full bg-primary flex items-center justify-end px-1.5 transition-all">
                  <div className="w-4.5 h-4.5 rounded-full bg-white shadow-sm"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="card-ledger border-l-4 border-destructive">
            <div className="flex items-center gap-3 mb-8">
              <Shield size={22} className="text-destructive" />
              <h3 className="text-[1.125rem] font-bold text-destructive tracking-tight">Security & Access</h3>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-[0.875rem] font-bold text-on-surface tracking-tight">Two-Factor Authentication</p>
                <p className="text-[0.75rem] text-on-surface-variant mt-1 font-medium">Mandatory for all administrator accounts</p>
              </div>
              <button className="btn-secondary text-destructive border-destructive/20 hover:bg-destructive/10">Configure 2FA</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
