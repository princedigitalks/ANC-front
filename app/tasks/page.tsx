'use client';

import React from 'react';
import { Plus, Search, Filter, CheckSquare, Clock, AlertCircle, Calendar, MoreHorizontal } from 'lucide-react';

const tasks = [
  { id: 1, title: 'Follow-up on TechFlow AMC Renewal', client: 'TechFlow Solutions', priority: 'high', dueDate: '2026-04-05', status: 'pending' },
  { id: 2, title: 'Update Domain DNS for Global Logistics', client: 'Global Logistics Ltd', priority: 'medium', dueDate: '2026-04-08', status: 'in-progress' },
  { id: 3, title: 'Send Q1 Report to Alpha Corp', client: 'Alpha Corp', priority: 'low', dueDate: '2026-04-10', status: 'pending' },
  { id: 4, title: 'Review Expired Domains List', client: 'System', priority: 'high', dueDate: '2026-04-02', status: 'overdue' },
  { id: 5, title: 'Client Onboarding: Global Logistics', client: 'Global Logistics Ltd', priority: 'medium', dueDate: '2026-04-12', status: 'completed' },
];

export default function TasksPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Tasks</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">Operational workflow & action items</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Task Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="input-ledger w-full pl-12"
          />
        </div>
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <select className="input-ledger w-full pl-12 appearance-none cursor-pointer">
            <option>All Statuses</option>
            <option>Pending</option>
            <option>In-Progress</option>
            <option>Completed</option>
          </select>
        </div>
        <div className="relative">
          <select className="input-ledger w-full appearance-none cursor-pointer">
            <option>Sort by: Due Date</option>
            <option>Priority (High-Low)</option>
            <option>Recently Created</option>
          </select>
        </div>
      </div>

      {/* Task List Section */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="card-ledger p-5 bg-surface-container-lowest hover:bg-surface-bright transition-all group flex items-center gap-5">
            <div className="flex-shrink-0">
              <button className={`w-7 h-7 rounded-md border-2 flex items-center justify-center transition-all ${
                task.status === 'completed' 
                  ? 'bg-primary border-primary text-white' 
                  : 'border-surface-container-high hover:border-primary bg-surface-container-lowest'
              }`}>
                {task.status === 'completed' && <CheckSquare size={16} />}
              </button>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h4 className={`text-[0.875rem] font-bold truncate ${
                  task.status === 'completed' ? 'text-on-surface-variant line-through' : 'text-on-surface'
                }`}>{task.title}</h4>
                <span className={`text-[0.625rem] font-bold uppercase px-2.5 py-1 rounded-full ${
                  task.priority === 'high' ? 'bg-destructive/10 text-destructive' : 
                  task.priority === 'medium' ? 'bg-primary-container/10 text-primary-container' : 'bg-surface-container-high text-on-surface-variant'
                }`}>{task.priority}</span>
              </div>
              <div className="flex items-center gap-5 text-[0.75rem] font-medium text-on-surface-variant">
                <p className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  Due: {task.dueDate}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock size={14} />
                  Client: {task.client}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className={`hidden sm:block text-[0.625rem] font-bold uppercase px-3 py-1.5 rounded-full ${
                task.status === 'overdue' ? 'bg-destructive/10 text-destructive' : 
                task.status === 'in-progress' ? 'bg-primary/10 text-primary' : 
                task.status === 'completed' ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'
              }`}>
                {task.status}
              </div>
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-md transition-all">
                <MoreHorizontal size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Task Summary Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Total Tasks</p>
          <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">24</p>
        </div>
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Pending</p>
          <p className="text-[1.5rem] font-bold text-primary tracking-tight">12</p>
        </div>
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Completed</p>
          <p className="text-[1.5rem] font-bold text-primary tracking-tight">8</p>
        </div>
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">Overdue</p>
          <p className="text-[1.5rem] font-bold text-destructive tracking-tight">4</p>
        </div>
      </div>
    </div>
  );
}
