"use client";

import React from "react";
import { CheckCircle2, Repeat, Star } from "lucide-react";
import type { DoctorPerformanceStats } from "@/services/doctorCases";

interface DoctorKpiCardsProps {
  stats: DoctorPerformanceStats | null;
  loading: boolean;
}

export function DoctorKpiCards({ stats, loading }: DoctorKpiCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Completed Procedures
          </span>
          <CheckCircle2 className="h-5 w-5 text-[#0D9488]" />
        </div>
        <p className="mt-3 text-3xl font-bold text-[#0F2942] tabular-nums">
          {stats?.completedProcedures ?? 0}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Across {stats?.completedAppointments ?? 0} completed appointments
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Patient Satisfaction
          </span>
          <Star className="h-5 w-5 text-amber-500" />
        </div>
        <p className="mt-3 text-3xl font-bold text-[#0F2942] tabular-nums">
          {stats?.satisfactionScore !== null && stats?.satisfactionScore !== undefined
            ? `${stats.satisfactionScore.toFixed(1)} / 5.0`
            : "N/A"}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {stats?.satisfactionScore !== null && stats?.satisfactionScore !== undefined
            ? "Verified patient feedback"
            : "No patient ratings recorded yet"}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Return Visit Rate
          </span>
          <Repeat className="h-5 w-5 text-[#0284C7]" />
        </div>
        <p className="mt-3 text-3xl font-bold text-[#0F2942] tabular-nums">
          {stats?.returnVisitRate ?? 0}%
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {stats?.returningPatients ?? 0} of {stats?.totalDistinctPatients ?? 0} patients returned
        </p>
      </div>
    </div>
  );
}
