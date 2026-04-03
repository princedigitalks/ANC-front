'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
  Minus
} from 'lucide-react';
import { KPICard } from '@/components/Dashboard/KPI';
import { RevenueChart } from '@/components/Dashboard/RevenueChart';
import { fetchClients } from '@/lib/api/clients';
import { fetchContracts, type Contract } from '@/lib/api/contracts';
import { useAuth } from '@/hooks/useAuth';

const recentActivity = [
  { id: 1, type: 'contract', action: 'New AMC Registered', target: 'TechFlow Solutions', time: '2h ago', status: 'success' },
  { id: 2, type: 'domain', action: 'Domain Expiring Soon', target: 'creative-studio.com', time: '5h ago', status: 'alert' },
  { id: 3, type: 'task', action: 'Follow-up Completed', target: 'Client: Alpha Corp', time: '1d ago', status: 'success' },
  { id: 4, type: 'client', action: 'New Client Added', target: 'Global Logistics Ltd', time: '2d ago', status: 'info' },
];

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    clients: 0,
    contracts: 0,
    activeContracts: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const [clientsData, contractsData] = await Promise.all([
          fetchClients(),
          fetchContracts()
        ]);

        const activeContracts = contractsData.filter((c: Contract) => c.status === 'active').length;
        
        // Simple parser for revenue (sums "$2,400" -> 2400)
        const totalRevenue = contractsData.reduce((acc: number, c: Contract) => {
          const val = parseFloat(c.value.replace(/[^0-9.]/g, ''));
          return isNaN(val) ? acc : acc + val;
        }, 0);

        setStats({
          clients: clientsData.length,
          contracts: contractsData.length,
          activeContracts,
          revenue: totalRevenue
        });
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) loadStats();
  }, [user]);

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Architecture Overview</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Real-time system health and performance analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Clock size={18} />
            <span>History</span>
          </button>
          <button className="btn-primary flex items-center gap-2" onClick={() => router.push('/contracts?new=true')}>
            <Plus size={18} />
            <span>New Contract</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <KPICard 
          label="Total Clients" 
          value={loading ? '...' : stats.clients.toString()} 
          trend={{ value: "+12%", type: 'up' }}
          icon={<Users size={20} />}
        />
        <KPICard 
          label="Active AMCs" 
          value={loading ? '...' : stats.activeContracts.toString()} 
          trend={{ value: "+5%", type: 'up' }}
          icon={<FileText size={20} />}
        />
        <KPICard 
          label="Expiring Assets" 
          value="5" 
          trend={{ value: "-2", type: 'down' }}
          icon={<Globe size={20} />}
        />
        <KPICard 
          label="Annual Revenue" 
          value={loading ? '...' : formatCurrency(stats.revenue)} 
          trend={{ value: "+8%", type: 'up' }}
          icon={<DollarSign size={20} />}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        {/* Recent Activity Ledger */}
        <div className="card-ledger flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Recent Activity</h3>
              <p className="text-[1.125rem] font-medium tracking-tight text-on-surface">System-wide event log</p>
            </div>
            <button className="text-[0.75rem] text-primary font-bold uppercase tracking-wider hover:underline">View All</button>
          </div>

          <div className="flex-1 space-y-6">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 rounded-md hover:bg-surface-bright transition-colors group">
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
                <div className="text-[0.7rem] text-on-surface-variant font-bold uppercase tracking-wider whitespace-nowrap">
                  {activity.time}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-outline-variant/10">
            <div className="bg-surface-container-low rounded-md p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-wider">System Status</span>
                <span className="text-[0.75rem] font-bold text-primary uppercase tracking-wider">Operational</span>
              </div>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className="w-[98%] h-full bg-primary rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card-ledger">
          <h4 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-6">Upcoming Renewals</h4>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-md hover:bg-surface-bright transition-all">
                <div>
                  <p className="text-[0.875rem] font-bold text-on-surface">Client {i} AMC</p>
                  <p className="text-[0.75rem] text-on-surface-variant">Due in {i * 5} days</p>
                </div>
                <button className="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-all">
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card-ledger">
          <h4 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-6">Pending Tasks</h4>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-md hover:bg-surface-bright transition-all">
                <div className="w-6 h-6 rounded-sm border-2 border-outline-variant/20 flex items-center justify-center bg-surface-container-low"></div>
                <div>
                  <p className="text-[0.875rem] font-bold text-on-surface">Follow-up Task {i}</p>
                  <p className="text-[0.75rem] text-on-surface-variant font-medium">Priority: High</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-ledger bg-primary/5">
          <div className="flex items-center gap-3 text-primary mb-4">
            <AlertCircle size={20} />
            <h4 className="text-[0.75rem] font-bold uppercase tracking-widest">System Alert</h4>
          </div>
          <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
            There are 5 domain assets expiring within the next 30 days. Please review the Domain Assets ledger to prevent service interruption.
          </p>
          <button className="mt-6 text-[0.75rem] font-bold text-primary uppercase tracking-wider hover:underline flex items-center gap-2">
            Review Now <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
