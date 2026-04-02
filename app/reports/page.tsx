'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Download, Calendar, Filter, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const revenueData = [
  { name: 'Q1', revenue: 45000, expenses: 32000 },
  { name: 'Q2', revenue: 52000, expenses: 34000 },
  { name: 'Q3', revenue: 48000, expenses: 31000 },
  { name: 'Q4', revenue: 61000, expenses: 38000 },
];

const clientDistribution = [
  { name: 'Software', value: 400 },
  { name: 'Finance', value: 300 },
  { name: 'Medical', value: 200 },
  { name: 'Retail', value: 100 },
];

const COLORS = ['#005dac', '#1976d2', '#444748', '#ebebeb'];

export default function ReportsPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Reports & Analytics</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Strategic performance & insights</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Calendar size={18} />
            <span>Select Period</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download size={18} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue vs Expenses */}
        <div className="card-ledger h-[450px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-[1rem] font-bold text-on-surface tracking-tight">Revenue vs Expenses</h3>
              <p className="text-[0.75rem] text-on-surface-variant mt-1 font-medium">Quarterly financial performance</p>
            </div>
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive"></div>
                <span className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest">Expenses</span>
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ebebeb" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#444748', fontSize: 11, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#444748', fontSize: 11, fontWeight: 600 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f3f3f3', opacity: 0.4 }}
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                    backdropFilter: 'blur(20px)',
                    border: 'none', 
                    borderRadius: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                  }}
                  itemStyle={{ fontSize: '12px', fontWeight: 700 }}
                  labelStyle={{ fontSize: '12px', fontWeight: 800, marginBottom: '6px', color: '#1a1c1c' }}
                />
                <Bar dataKey="revenue" fill="#005dac" radius={[6, 6, 0, 0]} barSize={36} />
                <Bar dataKey="expenses" fill="#FF3B30" radius={[6, 6, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Client Distribution */}
        <div className="card-ledger h-[450px] flex flex-col">
          <div className="mb-8">
            <h3 className="text-[1rem] font-bold text-on-surface tracking-tight">Client Distribution</h3>
            <p className="text-[0.75rem] text-on-surface-variant mt-1 font-medium">Industry-wise breakdown</p>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-10">
            <div className="w-full h-full max-w-[260px] max-h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={clientDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={105}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {clientDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                      backdropFilter: 'blur(20px)',
                      border: 'none', 
                      borderRadius: '12px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                    }}
                    itemStyle={{ fontSize: '12px', fontWeight: 700 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-col gap-5">
              {clientDistribution.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-4">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <div>
                    <p className="text-[0.75rem] font-bold text-on-surface tracking-tight">{entry.name}</p>
                    <p className="text-[0.625rem] text-on-surface-variant font-bold uppercase tracking-wider">{entry.value} Clients</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="card-ledger">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Avg. Contract Value</p>
          <div className="flex items-end justify-between">
            <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">$3,450</p>
            <div className="flex items-center text-primary text-[0.625rem] font-bold bg-primary/10 px-2 py-1 rounded-full">
              <TrendingUp size={14} className="mr-1" />
              12%
            </div>
          </div>
        </div>
        <div className="card-ledger">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Renewal Rate</p>
          <div className="flex items-end justify-between">
            <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">94.5%</p>
            <div className="flex items-center text-primary text-[0.625rem] font-bold bg-primary/10 px-2 py-1 rounded-full">
              <TrendingUp size={14} className="mr-1" />
              2%
            </div>
          </div>
        </div>
        <div className="card-ledger">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Customer LTV</p>
          <div className="flex items-end justify-between">
            <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">$12,800</p>
            <div className="flex items-center text-on-surface-variant text-[0.625rem] font-bold bg-surface-container-high px-2 py-1 rounded-full">
              <Minus size={14} className="mr-1" />
              0%
            </div>
          </div>
        </div>
        <div className="card-ledger">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Churn Risk Score</p>
          <div className="flex items-end justify-between">
            <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">Low</p>
            <div className="flex items-center text-primary text-[0.625rem] font-bold bg-primary/10 px-2 py-1 rounded-full">
              <TrendingDown size={14} className="mr-1" />
              Stable
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Insights */}
      <div className="card-ledger">
        <div className="flex items-center gap-3 mb-8">
          <TrendingUp size={22} className="text-primary" />
          <h3 className="text-[1.25rem] font-bold text-on-surface tracking-tight">Strategic Insights</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-primary/5 border border-primary/10">
              <h4 className="text-[0.625rem] font-bold text-primary uppercase tracking-widest mb-3">Growth Opportunity</h4>
              <p className="text-[0.875rem] text-on-surface leading-relaxed font-medium">
                The Medical industry segment has shown a 25% increase in AMC registrations this quarter. Recommend focusing marketing efforts on Healthcare IT solutions.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-primary/5 border border-primary/10">
              <h4 className="text-[0.625rem] font-bold text-primary uppercase tracking-widest mb-3">Efficiency Gain</h4>
              <p className="text-[0.875rem] text-on-surface leading-relaxed font-medium">
                Automated renewal processing has reduced the average renewal time from 18 days to 12 days, improving cash flow predictability.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/10">
              <h4 className="text-[0.625rem] font-bold text-destructive uppercase tracking-widest mb-3">Churn Alert</h4>
              <p className="text-[0.875rem] text-on-surface leading-relaxed font-medium">
                Clients in the Retail sector are experiencing higher churn rates (8.5%). Investigation into service satisfaction for this segment is advised.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-surface-container-low">
              <h4 className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest mb-3">System Performance</h4>
              <p className="text-[0.875rem] text-on-surface leading-relaxed font-medium">
                All system modules are operating within optimal parameters. Data consistency check completed with 100% accuracy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
