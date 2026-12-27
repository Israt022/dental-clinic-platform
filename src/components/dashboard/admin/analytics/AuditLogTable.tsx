"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Search, ShieldCheck } from "lucide-react";
import type { AuditLogsResponse } from "@/services/adminAnalytics";

interface AuditLogTableProps {
  data: AuditLogsResponse | null;
  loading: boolean;
  search: string;
  onSearchChange: (val: string) => void;
  page: number;
  onPageChange: (nextPage: number) => void;
}

export function AuditLogTable({
  data,
  loading,
  search,
  onSearchChange,
  page,
  onPageChange,
}: AuditLogTableProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#0D9488]" />
          <div>
            <h2 className="text-base font-bold text-[#0F2942]">
              Immutable Security &amp; PHI Access Audit Log
            </h2>
            <p className="text-xs text-slate-500">
              Read-only trail of logins, chart views, X-ray downloads, prescriptions, billing, and CMS actions.
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search action or IP..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-11 animate-pulse rounded-lg bg-slate-100" />
            ))}
          </div>
        ) : !data || data.logs.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No audit log entries matched your query.
          </p>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-3">Timestamp</th>
                <th className="py-2.5 px-3">Actor</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 pl-3">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.logs.map((log) => (
                <tr key={log.id}>
                  <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500 tabular-nums">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3">
                    {log.actor ? (
                      <div>
                        <span className="font-semibold text-[#0F2942]">
                          {log.actor.name}
                        </span>
                        <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          {log.actor.role}
                        </span>
                      </div>
                    ) : (
                      <span className="text-slate-400">System</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-700">
                    {log.action}
                  </td>
                  <td className="py-2.5 pl-3 text-slate-500 tabular-nums">
                    {log.ipAddress ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data && data.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>
            Page {page} of {data.totalPages} ({data.total} events)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-[#0F2942] disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={page >= data.totalPages}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-[#0F2942] disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
