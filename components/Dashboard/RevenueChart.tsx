'use client';

import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'JAN', revenue: 4000, amc: 2400 },
  { name: 'FEB', revenue: 3000, amc: 1398 },
  { name: 'MAR', revenue: 2000, amc: 9800 },
  { name: 'APR', revenue: 2780, amc: 3908 },
  { name: 'MAY', revenue: 1890, amc: 4800 },
  { name: 'JUN', revenue: 2390, amc: 3800 },
  { name: 'JUL', revenue: 3490, amc: 4300 },
];

export function RevenueChart() {
  return (
    <div className="card-ledger h-[450px] flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-[0.75rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Revenue Growth</h3>
          <p className="text-[1.25rem] font-medium tracking-tight text-on-surface">Monthly performance analytics</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-[0.7rem] text-on-surface-variant font-bold uppercase tracking-wider">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-container rounded-full"></div>
            <span className="text-[0.7rem] text-on-surface-variant font-bold uppercase tracking-wider">AMCs</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#005dac" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#005dac" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorAmc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1976d2" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#1976d2" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ebebeb" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#444748', fontSize: 10, fontWeight: 700 }}
              dy={15}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#444748', fontSize: 10, fontWeight: 700 }}
              dx={-15}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                backdropFilter: 'blur(20px)',
                border: 'none', 
                borderRadius: '12px',
                padding: '16px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)'
              }}
              itemStyle={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}
              labelStyle={{ fontSize: '10px', fontWeight: 800, marginBottom: '8px', color: '#005dac', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#005dac" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#005dac' }}
            />
            <Area 
              type="monotone" 
              dataKey="amc" 
              stroke="#1976d2" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorAmc)" 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#1976d2' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
