"use client";

import React from "react";
import { AlertTriangle, Search, UserCheck } from "lucide-react";
import type { AdminCrmPatient } from "@/services/adminBilling";

interface PatientCrmDirectoryProps {
  patients: AdminCrmPatient[];
  loading: boolean;
  search: string;
  onSearchChange: (val: string) => void;
  selectedPatientId: string | null;
  onSelectPatient: (patientId: string | null) => void;
}

export function PatientCrmDirectory({
  patients,
  loading,
  search,
  onSearchChange,
  selectedPatientId,
  onSelectPatient,
}: PatientCrmDirectoryProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F2942]">
            Patient CRM Directory
          </h2>
          <p className="text-xs text-slate-500">
            Search patients, inspect medical alerts &amp; no-show flags, or filter invoices by patient.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name, email, or phone..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {selectedPatientId && (
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F0FDFA] px-3.5 py-2 text-xs text-[#0F2942]">
          <span className="font-semibold">
            Filtering invoices for selected patient
          </span>
          <button
            type="button"
            onClick={() => onSelectPatient(null)}
            className="font-semibold text-[#0D9488] hover:underline"
          >
            Show All Patients
          </button>
        </div>
      )}

      <div className="mt-4 overflow-x-auto">
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : patients.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No patients matched your search.
          </p>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-3">Patient</th>
                <th className="py-2.5 px-3">Medical Alerts</th>
                <th className="py-2.5 px-3">Visits / No-Shows</th>
                <th className="py-2.5 px-3 text-right">Outstanding</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patients.map((p) => {
                const hasAlerts = Boolean(
                  p.medicalIntake?.drugAllergies ||
                    p.medicalIntake?.hasDiabetes ||
                    p.medicalIntake?.hasBloodPressure ||
                    p.medicalIntake?.bloodThinners,
                );
                const isSelected = selectedPatientId === p.id;
                return (
                  <tr key={p.id} className={isSelected ? "bg-[#F0FDFA]/60" : ""}>
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-[#0F2942]">{p.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {p.phone || p.email || "No contact"}
                      </p>
                    </td>
                    <td className="py-3 px-3">
                      {hasAlerts ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                          <AlertTriangle className="h-3 w-3" />
                          {p.medicalIntake?.drugAllergies || "Medical Alert"}
                        </span>
                      ) : (
                        <span className="text-slate-400">None</span>
                      )}
                    </td>
                    <td className="py-3 px-3 tabular-nums">
                      <span className="font-medium text-slate-700">{p.totalVisits}</span>
                      {p.noShowCount > 0 && (
                        <span className="ml-2 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                          {p.noShowCount} No-Show
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right font-semibold tabular-nums text-[#0F2942]">
                      ৳{p.outstandingBalance.toLocaleString()}
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectPatient(isSelected ? null : p.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                          isSelected
                            ? "border-[#0D9488] bg-[#0D9488] text-white"
                            : "border-slate-200 bg-white text-[#0F2942] hover:border-[#0D9488]"
                        }`}
                      >
                        <UserCheck className="h-3 w-3" />
                        {isSelected ? "Selected" : "View Invoices"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
