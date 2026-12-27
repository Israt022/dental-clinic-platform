"use client";

import React from "react";
import { Activity, DollarSign, Users, UserX } from "lucide-react";
import type { AnalyticsSummaryResponse } from "@/services/adminAnalytics";

interface AnalyticsKpiCardsProps {
  kpis: AnalyticsSummaryResponse["kpis"] | null;
  loading: boolean;
}

export function AnalyticsKpiCards({ kpis, loading }: AnalyticsKpiCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Monthly Revenue
          </span>
          <DollarSign className="h-5 w-5 text-[#0D9488]" />
        </div>
        <p className="mt-2.5 text-2xl font-bold text-[#0F2942] tabular-nums">
          ৳{(kpis?.monthlyRevenue ?? 0).toLocaleString()}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {kpis && kpis.revenueChangePercent >= 0 ? "+" : ""}
          {kpis?.revenueChangePercent ?? 0}% vs prev month (৳
          {(kpis?.previousMonthRevenue ?? 0).toLocaleString()})
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Chair Utilization
          </span>
          <Activity className="h-5 w-5 text-[#0284C7]" />
        </div>
        <p className="mt-2.5 text-2xl font-bold text-[#0F2942] tabular-nums">
          {kpis?.chairUtilizationPercent ?? 0}%
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Across {kpis?.activeChairsCount ?? 0} active clinic chairs
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Online vs Walk-In
          </span>
          <Users className="h-5 w-5 text-emerald-600" />
        </div>
        <p className="mt-2.5 text-2xl font-bold text-[#0F2942] tabular-nums">
          {kpis?.bookingRatio.onlinePercent ?? 0}% /{" "}
          {kpis?.bookingRatio.walkInPercent ?? 0}%
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {kpis?.bookingRatio.online ?? 0} online •{" "}
          {kpis?.bookingRatio.walkIn ?? 0} walk-in •{" "}
          {kpis?.bookingRatio.phone ?? 0} phone
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            No-Show Rate
          </span>
          <UserX className="h-5 w-5 text-amber-500" />
        </div>
        <p className="mt-2.5 text-2xl font-bold text-[#0F2942] tabular-nums">
          {kpis?.noShowRatePercent ?? 0}%
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {kpis?.noShowCount ?? 0} recorded no-shows in period
        </p>
      </div>
    </div>
  );
}
