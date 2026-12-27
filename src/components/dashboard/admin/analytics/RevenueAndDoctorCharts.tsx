"use client";

import React from "react";
import { BarChart3, Stethoscope } from "lucide-react";
import type { AnalyticsSummaryResponse } from "@/services/adminAnalytics";

interface RevenueAndDoctorChartsProps {
  revenueByCategory: AnalyticsSummaryResponse["revenueByCategory"];
  doctorUtilization: AnalyticsSummaryResponse["doctorUtilization"];
  loading: boolean;
}

export function RevenueAndDoctorCharts({
  revenueByCategory,
  doctorUtilization,
  loading,
}: RevenueAndDoctorChartsProps) {
  const maxCategoryRevenue = Math.max(
    1,
    ...revenueByCategory.map((c) => c.revenue),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Revenue by Procedure Category */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
          <BarChart3 className="h-5 w-5 text-[#0D9488]" />
          <h2 className="text-base font-bold text-[#0F2942]">
            Revenue by Procedure Category
          </h2>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-slate-100" />
            ))}
          </div>
        ) : revenueByCategory.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No paid revenue records found for the selected period.
          </p>
        ) : (
          <div className="space-y-3.5">
            {revenueByCategory.map((item) => {
              const pct = Math.round((item.revenue / maxCategoryRevenue) * 100);
              return (
                <div key={item.category}>
                  <div className="mb-1 flex justify-between text-xs font-medium text-[#0F2942]">
                    <span>{item.category}</span>
                    <span className="tabular-nums font-bold">
                      ৳{item.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#0D9488]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Doctor Utilization */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Stethoscope className="h-5 w-5 text-[#0284C7]" />
          <h2 className="text-base font-bold text-[#0F2942]">
            Doctor Utilization
          </h2>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-slate-100" />
            ))}
          </div>
        ) : doctorUtilization.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No doctor appointments found for the selected period.
          </p>
        ) : (
          <div className="space-y-3.5">
            {doctorUtilization.map((doc) => (
              <div key={doc.dentistId}>
                <div className="mb-1 flex justify-between text-xs font-medium text-[#0F2942]">
                  <span>
                    {doc.name}{" "}
                    <span className="text-slate-400">
                      ({doc.appointments} visits • {doc.bookedHours}h)
                    </span>
                  </span>
                  <span className="tabular-nums font-bold">
                    {doc.utilizationPercent}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0284C7]"
                    style={{ width: `${doc.utilizationPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
