"use client";

import React from "react";
import { CalendarDays, Download, Eye, Loader2, Pill, ShieldCheck } from "lucide-react";
import type { PatientPrescription } from "@/services/patientPrescriptions";

interface PrescriptionCardProps {
  prescription: PatientPrescription;
  downloadingId: string | null;
  onViewDetails: (rx: PatientPrescription) => void;
  onDownloadPdf: (id: string) => void;
}

export function PrescriptionCard({
  prescription,
  downloadingId,
  onViewDetails,
  onDownloadPdf,
}: PrescriptionCardProps) {
  const isDownloading = downloadingId === prescription.id;
  const isVerified = Boolean(
    prescription.dentistLicenseNo && prescription.signatureUrl,
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-teal-50 p-2.5 text-[#0D9488]">
            <Pill className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0F2942]">
              {prescription.title || prescription.diagnosis || "Dental Prescription"}
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              {prescription.dentistName}
              {prescription.dentistLicenseNo
                ? ` • Reg: ${prescription.dentistLicenseNo}`
                : ""}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" />
                {new Date(
                  prescription.issuedAt ?? prescription.createdAt,
                ).toLocaleDateString()}
              </span>
              {prescription.appointmentId && (
                <span>Visit ID: {prescription.appointmentId.slice(0, 8)}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              <ShieldCheck className="h-3 w-3" />
              Verified Rx
            </span>
          )}
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            {prescription.status}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-500">
          {prescription.items.length} prescribed medicine
          {prescription.items.length === 1 ? "" : "s"}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(prescription)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details
          </button>
          <button
            type="button"
            disabled={isDownloading}
            onClick={() => onDownloadPdf(prescription.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0F766E] disabled:opacity-60"
          >
            {isDownloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
