"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AlertCircle, BarChart3, Bell, RefreshCw } from "lucide-react";
import {
  getAdminAnalyticsSummary,
  getAdminAuditLogs,
  getAdminReminderLogs,
  type AnalyticsSummaryResponse,
  type AuditLogsResponse,
  type ReminderLogsResponse,
} from "@/services/adminAnalytics";
import { AnalyticsKpiCards } from "@/components/dashboard/admin/analytics/AnalyticsKpiCards";
import { RevenueAndDoctorCharts } from "@/components/dashboard/admin/analytics/RevenueAndDoctorCharts";
import { AuditLogTable } from "@/components/dashboard/admin/analytics/AuditLogTable";

export default function AdminAnalyticsPage() {
  const [branchId, setBranchId] = useState("");
  const [days, setDays] = useState(30);
  const [auditSearch, setAuditSearch] = useState("");
  const [auditPage, setAuditPage] = useState(1);

  const [summary, setSummary] = useState<AnalyticsSummaryResponse | null>(null);
  const [auditData, setAuditData] = useState<AuditLogsResponse | null>(null);
  const [reminders, setReminders] = useState<ReminderLogsResponse | null>(null);

  const [summaryLoading, setSummaryLoading] = useState(true);
  const [auditLoading, setAuditLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSummary = useCallback(async () => {
    setSummaryLoading(true);
    setError(null);
    try {
      const [sum, rem] = await Promise.all([
        getAdminAnalyticsSummary({
          branchId: branchId || undefined,
          days,
        }),
        getAdminReminderLogs(),
      ]);
      setSummary(sum);
      setReminders(rem);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load analytics.",
      );
    } finally {
      setSummaryLoading(false);
    }
  }, [branchId, days]);

  const loadAudit = useCallback(async () => {
    setAuditLoading(true);
    try {
      const data = await getAdminAuditLogs({
        search: auditSearch,
        page: auditPage,
        limit: 15,
      });
      setAuditData(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load audit logs.",
      );
    } finally {
      setAuditLoading(false);
    }
  }, [auditSearch, auditPage]);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    void loadAudit();
  }, [loadAudit]);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
            <BarChart3 className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-navy">
              Revenue Analytics &amp; Audit
            </h1>
            <p className="mt-0.5 text-sm text-navy-muted">
              Executive KPIs, procedure revenue, doctor utilization, and immutable PHI audit logs.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
            className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-navy focus:border-teal focus:outline-none"
          >
            <option value="">All Branches</option>
            {(summary?.branches ?? []).map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>

          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-navy focus:border-teal focus:outline-none"
          >
            <option value={7}>Last 7 Days</option>
            <option value={30}>Last 30 Days</option>
            <option value={90}>Last 90 Days</option>
            <option value={365}>Last 12 Months</option>
          </select>

          <button
            type="button"
            onClick={() => {
              void loadSummary();
              void loadAudit();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-navy hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* S1: Executive KPIs */}
      <AnalyticsKpiCards kpis={summary?.kpis ?? null} loading={summaryLoading} />

      {/* S2: Revenue & Doctor Utilization Charts */}
      <RevenueAndDoctorCharts
        revenueByCategory={summary?.revenueByCategory ?? []}
        doctorUtilization={summary?.doctorUtilization ?? []}
        loading={summaryLoading}
      />

      {/* S2: Automated Reminder Delivery Logs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Bell className="h-5 w-5 text-amber-500" />
          <h2 className="text-base font-bold text-[#0F2942]">
            Automated SMS / Email Reminder Delivery Logs
          </h2>
        </div>
        <p className="mt-4 rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500">
          {reminders?.message ??
            "Automated reminder delivery tracking is not yet configured."}
        </p>
      </div>

      {/* S3: Immutable Security & PHI Access Audit Log */}
      <AuditLogTable
        data={auditData}
        loading={auditLoading}
        search={auditSearch}
        onSearchChange={(val) => {
          setAuditSearch(val);
          setAuditPage(1);
        }}
        page={auditPage}
        onPageChange={setAuditPage}
      />
    </div>
  );
}
