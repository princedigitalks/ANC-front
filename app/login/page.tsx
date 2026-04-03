'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Loader2, AlertCircle } from 'lucide-react';
import { login as apiLogin } from '@/lib/api/auth';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    try {
      setLoading(true);
      setError(null);
      const data = await apiLogin(email, password);
      login(data.token, data.user);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary-rgb),0.05),transparent_40%)]">
      <div className="w-full max-w-md space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-primary/20">
            <LogIn size={32} className="text-primary" />
          </div>
          <h1 className="headline-lg text-on-surface">The Architectural Ledger</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium">Precision Management for AMC & Assets</p>
        </div>

        {/* Login Card */}
        <div className="bg-surface-container rounded-[2rem] p-10 border border-outline-variant shadow-2xl shadow-primary/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 flex items-start gap-3 text-destructive animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
                <p className="text-[0.75rem] font-bold uppercase tracking-wider">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest pl-1">Email Authority</label>
                <input 
                  type="email" 
                  className="input-ledger w-full h-14" 
                  placeholder="admin@test.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest pl-1">Authentication Key</label>
                <input 
                  type="password" 
                  className="input-ledger w-full h-14" 
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full h-14 flex items-center justify-center gap-3 text-[1rem]"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  <LogIn size={20} />
                  <span>Establish Session</span>
                </>
              )}
            </button>
          </form>

          {/* Test Accounts Tip */}
          <div className="mt-8 pt-8 border-t border-outline-variant">
            <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest text-center mb-4">Development Credentials</p>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 rounded-lg bg-surface-container-high border border-outline-variant">
                <p className="text-[0.6rem] font-bold text-primary">ADMIN</p>
                <p className="text-[0.55rem] text-on-surface-variant">admin@test.com</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-surface-container-high border border-outline-variant">
                <p className="text-[0.6rem] font-bold text-primary">MANAGER</p>
                <p className="text-[0.55rem] text-on-surface-variant">manager@test.com</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-surface-container-high border border-outline-variant">
                <p className="text-[0.6rem] font-bold text-primary">VIEWER</p>
                <p className="text-[0.55rem] text-on-surface-variant">viewer@test.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.2em] opacity-50">
          SYSTEM VERSION 3.0.0 • ENCRYPTED SESSION
        </p>
      </div>
    </div>
  );
}
