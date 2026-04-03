"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  CheckSquare,
  Clock,
  Calendar,
  Pencil,
  Trash2,
} from "lucide-react";
import { Modal, ConfirmDialog } from "@/components/Modal";

interface Task {
  id: number;
  title: string;
  client: string;
  priority: "high" | "medium" | "low";
  dueDate: string;
  status: "pending" | "in-progress" | "completed" | "overdue";
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Follow-up on TechFlow AMC Renewal",
    client: "TechFlow Solutions",
    priority: "high",
    dueDate: "2026-04-05",
    status: "pending",
  },
  {
    id: 2,
    title: "Update Domain DNS for Global Logistics",
    client: "Global Logistics Ltd",
    priority: "medium",
    dueDate: "2026-04-08",
    status: "in-progress",
  },
  {
    id: 3,
    title: "Send Q1 Report to Alpha Corp",
    client: "Alpha Corp",
    priority: "low",
    dueDate: "2026-04-10",
    status: "pending",
  },
  {
    id: 4,
    title: "Review Expired Domains List",
    client: "System",
    priority: "high",
    dueDate: "2026-04-02",
    status: "overdue",
  },
  {
    id: 5,
    title: "Client Onboarding: Global Logistics",
    client: "Global Logistics Ltd",
    priority: "medium",
    dueDate: "2026-04-12",
    status: "completed",
  },
];

const emptyForm: Omit<Task, "id"> = {
  title: "",
  client: "",
  priority: "medium",
  dueDate: "",
  status: "pending",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form, setForm] = useState<Omit<Task, "id">>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);

  const filtered = tasks.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.client.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "All Statuses" ||
      t.status === statusFilter.toLowerCase().replace("-", "-");
    return matchSearch && matchStatus;
  });

  const openAdd = () => {
    setEditingTask(null);
    setForm(emptyForm);
    setModalOpen(true);
  };
  const openEdit = (t: Task) => {
    setEditingTask(t);
    setForm({
      title: t.title,
      client: t.client,
      priority: t.priority,
      dueDate: t.dueDate,
      status: t.status,
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id ? { ...editingTask, ...form } : t,
        ),
      );
    } else {
      setTasks((prev) => [...prev, { ...form, id: Date.now() }]);
    }
    setModalOpen(false);
  };

  const toggleComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "completed" ? "pending" : "completed" }
          : t,
      ),
    );
  };

  const handleDelete = () => {
    if (deleteTarget)
      setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const counts = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    completed: tasks.filter((t) => t.status === "completed").length,
    overdue: tasks.filter((t) => t.status === "overdue").length,
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="headline-lg text-on-surface">Tasks</h1>
          <p className="text-[0.875rem] text-on-surface-variant font-medium mt-2">
            Operational workflow & action items
          </p>
        </div>
        <button
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
          onClick={openAdd}
        >
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="relative col-span-1 lg:col-span-2">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            type="text"
            placeholder="Search tasks..."
            className="input-ledger w-full pl-12"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="relative">
          <Filter
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <select
            className="input-ledger w-full pl-12 appearance-none cursor-pointer"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In-Progress</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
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

      <div className="space-y-4">
        {filtered.map((task) => (
          <div
            key={task.id}
            className="card-ledger p-5 bg-surface-container-lowest hover:bg-surface-bright transition-all group flex items-center gap-5"
          >
            <div className="flex-shrink-0">
              <button
                onClick={() => toggleComplete(task.id)}
                className={`w-7 h-7 rounded-md border-2 flex items-center justify-center transition-all ${task.status === "completed" ? "bg-primary border-primary text-white" : "border-surface-container-high hover:border-primary bg-surface-container-lowest"}`}
              >
                {task.status === "completed" && <CheckSquare size={16} />}
              </button>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h4
                  className={`text-[0.875rem] font-bold truncate ${task.status === "completed" ? "text-on-surface-variant line-through" : "text-on-surface"}`}
                >
                  {task.title}
                </h4>
                <span
                  className={`text-[0.625rem] font-bold uppercase px-2.5 py-1 rounded-full ${task.priority === "high" ? "bg-destructive/10 text-destructive" : task.priority === "medium" ? "bg-primary-container/10 text-primary-container" : "bg-surface-container-high text-on-surface-variant"}`}
                >
                  {task.priority}
                </span>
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

            <div className="flex items-center gap-2">
              <div
                className={`hidden sm:block text-[0.625rem] font-bold uppercase px-3 py-1.5 rounded-full ${task.status === "overdue" ? "bg-destructive/10 text-destructive" : task.status === "in-progress" ? "bg-primary/10 text-primary" : task.status === "completed" ? "bg-primary/10 text-primary" : "bg-surface-container-high text-on-surface-variant"}`}
              >
                {task.status}
              </div>
              <button
                onClick={() => openEdit(task)}
                className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-bright rounded-md transition-all"
                title="Edit"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => setDeleteTarget(task)}
                className="p-2 text-on-surface-variant hover:text-destructive hover:bg-destructive/10 rounded-md transition-all"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card-ledger p-10 text-center text-on-surface-variant text-[0.875rem]">
            No tasks found.
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">
            Total Tasks
          </p>
          <p className="text-[1.5rem] font-bold text-on-surface tracking-tight">
            {counts.total}
          </p>
        </div>
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">
            Pending
          </p>
          <p className="text-[1.5rem] font-bold text-primary tracking-tight">
            {counts.pending}
          </p>
        </div>
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">
            Completed
          </p>
          <p className="text-[1.5rem] font-bold text-primary tracking-tight">
            {counts.completed}
          </p>
        </div>
        <div className="card-ledger p-5 text-center">
          <p className="text-[0.625rem] text-on-surface-variant uppercase font-bold tracking-widest mb-2">
            Overdue
          </p>
          <p className="text-[1.5rem] font-bold text-destructive tracking-tight">
            {counts.overdue}
          </p>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTask ? "Edit Task" : "New Task"}
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">
              Task Title *
            </label>
            <input
              className="input-ledger w-full"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="e.g. Follow-up on renewal"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">
                Client
              </label>
              <input
                className="input-ledger w-full"
                value={form.client}
                onChange={(e) =>
                  setForm((f) => ({ ...f, client: e.target.value }))
                }
                placeholder="e.g. TechFlow Solutions"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">
                Due Date
              </label>
              <input
                type="date"
                className="input-ledger w-full"
                value={form.dueDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, dueDate: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">
                Priority
              </label>
              <select
                className="input-ledger w-full appearance-none cursor-pointer"
                value={form.priority}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    priority: e.target.value as Task["priority"],
                  }))
                }
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[0.625rem] font-bold text-on-surface-variant uppercase tracking-widest">
                Status
              </label>
              <select
                className="input-ledger w-full appearance-none cursor-pointer"
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    status: e.target.value as Task["status"],
                  }))
                }
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In-Progress</option>
                <option value="completed">Completed</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setModalOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button onClick={handleSave} className="btn-primary">
              {editingTask ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
}
