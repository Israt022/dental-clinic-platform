"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, ClipboardList } from "lucide-react";
import type { ClinicalAppointmentEntry } from "@/services/doctorClinical";

interface VisitTimelinePanelProps {
  patientId: string;
  visits: ClinicalAppointmentEntry[];
}

export function VisitTimelinePanel({ patientId, visits }: VisitTimelinePanelProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F2942]">Visit Timeline & Treatment Plans</h2>
          <p className="text-xs text-slate-500">
            Chronological appointment history and quick handoff to Treatment Plans & Digital Rx.
          </p>
        </div>

        <Link
          href={`/doctor/plans?patientId=${encodeURIComponent(patientId)}`}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F766E]"
        >
          <ClipboardList className="h-4 w-4" />
          Treatment Plans & Digital Rx
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-4 space-y-2.5">
        {visits.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500">
            No visit history found for this patient.
          </div>
        ) : (
          visits.map((visit) => (
            <div
              key={visit.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs"
            >
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-[#0F2942]">
                    {visit.appointmentServices.length > 0
                      ? visit.appointmentServices.map((s) => s.serviceName).join(", ")
                      : "Dental Consultation"}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {new Date(visit.appointmentDate).toLocaleString()} •{" "}
                    {visit.branch?.name ?? "Main Clinic"} • {visit.dentist.name}
                  </p>
                  {visit.reason && (
                    <p className="mt-1 text-[11px] text-slate-600">
                      Chief complaint: {visit.reason}
                    </p>
                  )}
                </div>
              </div>

              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                {visit.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
