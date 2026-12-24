"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import {
  getDoctorPatientClinicalChart,
  type DoctorClinicalChartData,
} from "@/services/doctorClinical";
import PatientClinicalBanner from "@/components/dashboard/doctor/clinical/PatientClinicalBanner";
import { OdontogramChart } from "@/components/dashboard/doctor/clinical/OdontogramChart";
import { SoapNotesPanel } from "@/components/dashboard/doctor/clinical/SoapNotesPanel";
import { DiagnosticUploaderPanel } from "@/components/dashboard/doctor/clinical/DiagnosticUploaderPanel";
import { VisitTimelinePanel } from "@/components/dashboard/doctor/clinical/VisitTimelinePanel";

export default function DoctorPatientChartPage() {
  const params = useParams<{ id: string }>();
  const patientId = params?.id ?? "";

  const [chart, setChart] = useState<DoctorClinicalChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadChart = useCallback(async () => {
    if (!patientId) return;
    setError(null);
    try {
      const data = await getDoctorPatientClinicalChart(patientId);
      setChart(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load patient clinical chart."
      );
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    setLoading(true);
    void loadChart();
  }, [loadChart]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="h-7 w-7 animate-spin text-[#0D9488]" />
        <p className="text-sm font-medium">Loading Electronic Dental Record...</p>
      </div>
    );
  }

  if (error || !chart) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
        <AlertCircle className="mx-auto mb-2 h-8 w-8 text-rose-600" />
        <h1 className="text-base font-bold text-rose-900">
          Unable to Load Patient Chart
        </h1>
        <p className="mt-1 text-xs text-rose-700">
          {error ?? "Patient record not found or unauthorized."}
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <Link
            href="/doctor/schedule"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Schedule
          </Link>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void loadChart();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F766E]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/doctor/schedule"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2942]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Doctor Schedule
        </Link>
        <button
          type="button"
          onClick={() => void loadChart()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh Chart
        </button>
      </div>

      {/* S1: Patient Clinical Banner */}
      <PatientClinicalBanner patient={chart.patient} />

      {/* S2: Interactive 32-Tooth Odontogram */}
      <OdontogramChart
        patientId={chart.patient.id}
        teeth={chart.teeth}
        toothHistory={chart.toothHistory}
        onSaved={loadChart}
      />

      {/* S3 & S4: Structured SOAP Notes + Diagnostic Uploader */}
      <div className="grid gap-6 xl:grid-cols-2">
        <SoapNotesPanel
          patientId={chart.patient.id}
          notes={chart.clinicalNotes}
          visits={chart.appointments}
          onSaved={loadChart}
        />
        <DiagnosticUploaderPanel
          patientId={chart.patient.id}
          files={chart.diagnosticFiles}
          onUpdated={loadChart}
        />
      </div>

      {/* S5: Visit Timeline & Treatment Plan Navigation */}
      <VisitTimelinePanel
        patientId={chart.patient.id}
        visits={chart.appointments}
      />
    </div>
  );
}
