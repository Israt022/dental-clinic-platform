"use client";

import React from "react";
import { Download, Loader2, Pill, X } from "lucide-react";
import type { PatientPrescription } from "@/services/patientPrescriptions";

interface PrescriptionDetailsModalProps {
  prescription: PatientPrescription;
  downloading: boolean;
  onDownloadPdf: (id: string) => void;
  onClose: () => void;
}

export function PrescriptionDetailsModal({
  prescription,
  downloading,
  onDownloadPdf,
  onClose,
}: PrescriptionDetailsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Pill className="h-5 w-5 text-[#0D9488]" />
            <div>
              <h3 className="text-base font-bold text-[#0F2942]">
                {prescription.title || "Digital Dental Prescription"}
              </h3>
              <p className="text-xs text-slate-500">
                {prescription.dentistName}
                {prescription.dentistLicenseNo
                  ? ` • Reg: ${prescription.dentistLicenseNo}`
                  : ""}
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
          {prescription.diagnosis && (
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                Diagnosis
              </p>
              <p className="mt-1 text-slate-700">{prescription.diagnosis}</p>
            </div>
          )}

          <div>
            <h4 className="mb-2 font-bold text-[#0F2942]">
              Prescribed Medicines ({prescription.items.length})
            </h4>
            <div className="space-y-2">
              {prescription.items.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 p-3.5"
                >
                  <p className="font-semibold text-[#0F2942]">
                    {idx + 1}. {item.medicineName}
                    {item.strength ? ` (${item.strength})` : ""}
                  </p>
                  <p className="mt-1 text-slate-600">
                    Dosage: {item.dosage} • Frequency: {item.frequency} • Duration:{" "}
                    {item.duration}
                  </p>
                  {item.instructions && (
                    <p className="mt-1 text-slate-500">
                      Instructions: {item.instructions}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {prescription.notes && (
            <div className="rounded-xl border border-slate-200 p-3.5">
              <p className="text-[11px] font-semibold uppercase text-slate-400">
                Clinical Notes
              </p>
              <p className="mt-1 text-slate-700">{prescription.notes}</p>
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            disabled={downloading}
            onClick={() => onDownloadPdf(prescription.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] disabled:opacity-60"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download Verified PDF
          </button>
        </div>
      </div>
    </div>
  );
}
