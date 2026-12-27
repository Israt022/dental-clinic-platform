"use client";

import React from "react";
import { CheckCircle2, Clock, FileText, X } from "lucide-react";
import type { PatientTreatmentPlan } from "@/services/patientRecords";

interface TreatmentPlanDetailModalProps {
  plan: PatientTreatmentPlan;
  onClose: () => void;
}

function formatDoctorName(name: string) {
  const trimmed = name.trim();
  if (/^dr\.?\s/i.test(trimmed)) return trimmed;
  return `Dr. ${trimmed}`;
}

export function TreatmentPlanDetailModal({
  plan,
  onClose,
}: TreatmentPlanDetailModalProps) {
  const progress =
    plan.progress.totalItems > 0
      ? Math.round(
          (plan.progress.completedItems / plan.progress.totalItems) * 100,
        )
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-[#0D9488]" />
            <div>
              <h3 className="text-base font-bold text-[#0F2942]">{plan.title}</h3>
              <p className="text-xs text-slate-500">
                {formatDoctorName(plan.dentist.name)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs">
          <div className="grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                Plan Status
              </p>
              <p className="mt-1 font-bold text-[#0F2942]">{plan.status}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                Consent Status
              </p>
              <p className="mt-1 font-bold text-[#0F2942]">
                {plan.consentStatus}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                Total Estimate
              </p>
              <p className="mt-1 font-bold text-[#0F2942] tabular-nums">
                ৳{Number(plan.totalCost).toLocaleString("en-BD")}
              </p>
            </div>
          </div>

          {plan.diagnosis && (
            <div className="rounded-xl border border-slate-200 p-3.5">
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                Clinical Diagnosis
              </p>
              <p className="mt-1 text-slate-700">{plan.diagnosis}</p>
            </div>
          )}

          {/* Progress */}
          <div className="rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center justify-between font-semibold text-[#0F2942]">
              <span>
                Visit Progress ({plan.progress.completedVisits} of{" "}
                {plan.progress.totalVisits} Visits Completed)
              </span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#0D9488]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Procedures */}
          <div>
            <h4 className="mb-2 font-bold text-[#0F2942]">
              Planned Procedures ({plan.items.length})
            </h4>
            {plan.items.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-slate-500">
                No procedures listed in this plan.
              </p>
            ) : (
              <div className="space-y-2">
                {plan.items.map((item) => {
                  const isDone = item.status === "Completed";
                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Clock className="h-4 w-4 text-amber-500" />
                        )}
                        <div>
                          <p className="font-semibold text-[#0F2942]">
                            {item.procedureName}
                            {item.toothNumber ? ` (Tooth #${item.toothNumber})` : ""}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Visit {item.visitNumber} • {item.status}
                          </p>
                        </div>
                      </div>
                      <span className="font-semibold tabular-nums text-[#0F2942]">
                        ৳{Number(item.price).toLocaleString("en-BD")}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
