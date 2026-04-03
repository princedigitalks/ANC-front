'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (item: T) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
}

export function DataTable<T extends { id: string | number }>({ columns, data, onRowClick, onEdit, onDelete }: DataTableProps<T>) {
  return (
    <div className="w-full overflow-hidden rounded-md bg-surface-container-lowest shadow-none">
      <div className="overflow-x-auto">
        <table className="table-ledger">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className={cn("text-[0.7rem] font-bold uppercase tracking-widest", col.className)}>{col.header}</th>
              ))}
              {(onEdit || onDelete) && <th className="w-24 text-right pr-4 text-[0.7rem] font-bold uppercase tracking-widest text-on-surface-variant">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                onClick={() => onRowClick?.(item)}
                className={cn("transition-colors duration-150", onRowClick ? "cursor-pointer" : "")}
              >
                {columns.map((col, idx) => (
                  <td key={idx} className={cn("py-5 px-4 text-[0.875rem] text-on-surface", col.className)}>
                    {typeof col.accessor === 'function'
                      ? col.accessor(item)
                      : (item[col.accessor] as React.ReactNode)}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="py-5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(item)}
                          className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-bright rounded-md transition-all"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(item)}
                          className="p-2 text-on-surface-variant hover:text-destructive hover:bg-destructive/10 rounded-md transition-all"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <div className="flex items-center justify-between p-6 bg-surface-container-low">
        <p className="text-[0.75rem] text-on-surface-variant font-bold uppercase tracking-wider">
          Showing <span className="text-primary">1</span> to <span className="text-primary">{data.length}</span> of <span className="text-primary">{data.length}</span> entries
        </p>
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-bright rounded-md disabled:opacity-30 transition-all" disabled>
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-1 px-2">
            <button className="w-9 h-9 flex items-center justify-center rounded-md bg-linear-to-br from-primary to-primary-container text-on-primary text-[0.75rem] font-bold shadow-sm">
              1
            </button>
          </div>
          <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-bright rounded-md transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
