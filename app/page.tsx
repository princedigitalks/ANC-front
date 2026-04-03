'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Users, 
  FileText, 
  Globe, 
  DollarSign, 
  Plus, 
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar
} from 'lucide-react';
import { KPICard } from '@/components/Dashboard/KPI';
import { RevenueChart } from '@/components/Dashboard/RevenueChart';
import { fetchClients, type Client } from '@/lib/api/clients';
import { fetchContracts, type Contract } from '@/lib/api/contracts';
import { useAuth } from '@/hooks/useAuth';
import { formatDistanceToNow } from 'date-fns';

interface Activity {
  id: string;
  type: 'client' | 'contract';
  action: string;
  target: string;
  time: string;
  date: Date;
  status: 'success' | 'info' | 'alert';
}

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    clients: 0,
    activeContracts: 0,
    revenue: 0,
    expiringSoon: 0
  });
  const [activities, setActivities] = useState<Activity[]>([]);
  const [upcomingRenewals, setUpcomingRenewals] = useState<Contract[]>([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const [clients, contracts] = await Promise.all([
          fetchClients(),
          fetchContracts()
        ]);

        // 1. Calculate Stats
        const activeContracts = contracts.filter((c: Contract) => c.status === 'active');
        const expiringSoon = contracts.filter((c: Contract) => {
          const daysToExpiry = (new Date(c.endDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24);
          return daysToExpiry > 0 && daysToExpiry <= 30;
        });

        const totalRevenue = contracts.reduce((acc: number, c: Contract) => {
          const val = parseFloat(c.value.replace(/[^0-9.]/g, ''));
          return isNaN(val) ? acc : acc + val;
        }, 0);

        setStats({
          clients: clients.length,
          activeContracts: activeContracts.length,
          revenue: totalRevenue,
          expiringSoon: expiringSoon.length
        });

        // 2. Build Activity Timeline
        const clientActivities: Activity[] = clients.slice(0, 5).map((c: Client) => ({
          id: c.id || c._id || Math.random().toString(),
          type: 'client',
          action: 'New Client Registered',
          target: c.name,
          time: formatDistanceToNow(new Date(c.createdAt || new Date()), { addSuffix: true }),
          date: new Date(c.createdAt || new Date()),
          status: 'success'
        }));

        const contractActivities: Activity[] = contracts.slice(0, 5).map((c: Contract) => ({
          id: c.id || c._id || Math.random().toString(),
          type: 'contract',
          action: 'AMC Contract Created',
          target: `${c.client} - ${c.service}`,
          time: formatDistanceToNow(new Date(c.createdAt || new Date()), { addSuffix: true }),
          date: new Date(c.createdAt || new Date()),
          status: 'info'
        }));

        const merged = [...clientActivities, ...contractActivities]
          .sort((a, b) => b.date.getTime() - a.date.getTime())
          .slice(0, 6);

        setActivities(merged);

        // 3. Upcoming Renewals
        setUpcomingRenewals(expiringSoon.slice(0, 3));

      } catch (err) {
        console.error('Dashboard Load Error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) loadDashboardData();
  }, [user]);

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface tracking-tight">Architecture Overview</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Real-time system health and performance analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2 group transition-all" onClick={() => router.push('/reports')}>
            <Clock size={18} className="group-hover:rotate-180 transition-transform duration-500" />
            <span>History</span>
          </button>
          <button className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/10" onClick={() => router.push('/contracts?new=true')}>
            <Plus size={18} />
            <span>New Contract</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <KPICard 
          label="Total Clients" 
          value={loading ? '...' : stats.clients} 
          trend={{ value: "+12%", type: 'up' }}
          icon={<Users size={20} />}
          href="/clients"
        />
        <KPICard 
          label="Active AMCs" 
          value={loading ? '...' : stats.activeContracts} 
          trend={{ value: "+5%", type: 'up' }}
          icon={<FileText size={20} />}
          href="/contracts"
        />
        <KPICard 
          label="Expiring Assets" 
          value={loading ? '...' : stats.expiringSoon} 
          trend={{ value: `${stats.expiringSoon}`, type: stats.expiringSoon > 0 ? 'down' : 'neutral' }}
          icon={<Globe size={20} />}
          href="/renewals"
        />
        <KPICard 
          label="Annual Revenue" 
          value={loading ? '...' : formatCurrency(stats.revenue)} 
          trend={{ value: "+8%", type: 'up' }}
          icon={<DollarSign size={20} />}
          href="/reports"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        {/* Recent Activity Ledger */}
        <div className="card-ledger flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Recent Activity</h3>
              <p className="text-[1.125rem] font-medium tracking-tight text-on-surface">System-wide event log</p>
            </div>
            <button className="text-[0.75rem] text-primary font-bold uppercase tracking-wider hover:underline" onClick={() => router.push('/reports')}>View All</button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto custom-scrollbar pr-2">
            {loading ? (
              [1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-surface-container-high rounded-xl animate-pulse" />)
            ) : activities.length > 0 ? (
              activities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-bright transition-all group cursor-pointer border border-transparent hover:border-outline-variant/10">
                  <div className="mt-1">
                    {activity.status === 'success' && <CheckCircle2 size={18} className="text-primary" />}
                    {activity.status === 'alert' && <AlertCircle size={18} className="text-destructive" />}
                    {activity.status === 'info' && <Clock size={18} className="text-primary-container" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[0.875rem] font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                      {activity.action}
                    </p>
                    <p className="text-[0.75rem] text-on-surface-variant truncate mt-1">
                      {activity.target}
                    </p>
                  </div>
                  <div className="text-[0.65rem] text-on-surface-variant font-bold uppercase tracking-wider whitespace-nowrap pt-1">
                    {activity.time}
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-50">
                <Clock size={40} className="mb-4" />
                <p className="text-sm font-bold uppercase tracking-widest">No recent events</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-outline-variant/10">
            <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">Storage Integrity</span>
                <span className="text-[0.75rem] font-bold text-primary uppercase tracking-wider tabular-nums">99.8% Optimized</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                <div className="w-[99.8%] h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '99.8%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
        <div className="card-ledger border-l-4 border-l-primary">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest">Upcoming Renewals</h4>
            <Calendar size={18} className="text-primary opacity-50" />
          </div>
          <div className="space-y-3">
            {loading ? (
              [1, 2].map(i => <div key={i} className="h-12 bg-surface-container-high rounded-lg animate-pulse" />)
            ) : upcomingRenewals.length > 0 ? (
              upcomingRenewals.map((renewal) => (
                <div key={renewal.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-bright transition-all group cursor-pointer border border-transparent hover:border-outline-variant/10">
                  <div className="min-w-0">
                    <p className="text-[0.875rem] font-bold text-on-surface truncate tracking-tight">{renewal.client}</p>
                    <p className="text-[0.75rem] text-on-surface-variant truncate">{renewal.service}</p>
                  </div>
                  <button className="p-2 rounded-full hover:bg-primary/10 text-on-surface-variant hover:text-primary transition-all shrink-0">
                    <ArrowRight size={18} />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-widest py-4 text-center">No immediate renewals</p>
            )}
          </div>
        </div>
        
        <div className="card-ledger">
          <h4 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-6">System Health</h4>
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-[0.8125rem] font-medium text-on-surface">API Latency</span>
              <span className="text-[0.75rem] font-bold text-primary tabular-nums">24ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[0.8125rem] font-medium text-on-surface">Database Sync</span>
              <span className="text-[0.75rem] font-bold text-primary">Healthy</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[0.8125rem] font-medium text-on-surface">Asset Security</span>
              <span className="text-[0.75rem] font-bold text-primary">Tier-1</span>
            </div>
          </div>
        </div>

        <div className="card-ledger bg-primary/5 border border-primary/10 group hover:bg-primary/10 transition-all cursor-pointer" onClick={() => router.push('/renewals')}>
          <div className="flex items-center gap-3 text-primary mb-4 transition-transform group-hover:translate-x-1 duration-300">
            <AlertCircle size={20} />
            <h4 className="text-[0.75rem] font-bold uppercase tracking-widest leading-none">System Alert</h4>
          </div>
          <p className="text-[0.875rem] text-on-surface-variant leading-relaxed font-medium">
            There are {stats.expiringSoon} AMC contracts expiring within the next 30 days. Please review the Renewals Management ledger to prevent service interruption.
          </p>
          <div className="mt-8 flex items-center gap-2 text-[0.75rem] font-bold text-primary uppercase tracking-wider group-hover:underline">
            Review Module <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </div>
  );
}
