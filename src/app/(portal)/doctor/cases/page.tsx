"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AlertCircle, Images, RefreshCw } from "lucide-react";
import {
  getDoctorCases,
  getDoctorCaseServices,
  getDoctorCaseStats,
  type DoctorBeforeAfterCase,
  type DoctorCaseServiceOption,
  type DoctorPerformanceStats,
} from "@/services/doctorCases";
import { DoctorKpiCards } from "@/components/dashboard/doctor/cases/DoctorKpiCards";
import { CaseSubmissionForm } from "@/components/dashboard/doctor/cases/CaseSubmissionForm";
import { SubmittedCasesList } from "@/components/dashboard/doctor/cases/SubmittedCasesList";

export default function DoctorCasesPage() {
  const [stats, setStats] = useState<DoctorPerformanceStats | null>(null);
  const [services, setServices] = useState<DoctorCaseServiceOption[]>([]);
  const [cases, setCases] = useState<DoctorBeforeAfterCase[]>([]);
  const [editingCase, setEditingCase] = useState<DoctorBeforeAfterCase | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setError(null);
    try {
      const [statsData, servicesData, casesData] = await Promise.all([
        getDoctorCaseStats(),
        getDoctorCaseServices(),
        getDoctorCases(),
      ]);
      setStats(statsData);
      setServices(servicesData);
      setCases(casesData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load Case Gallery & Stats.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    void loadAll();
  }, [loadAll]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
            <Images className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy">
              Case Gallery &amp; Stats
            </h1>
            <p className="text-xs text-navy-muted">
              Live clinical performance KPIs and Before/After case submissions to Admin CMS.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            void loadAll();
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* S1: Doctor Performance KPIs */}
      <DoctorKpiCards stats={stats} loading={loading} />

      {/* S2: Submit Standardized Before/After Clinical Case */}
      <CaseSubmissionForm
        services={services}
        editingCase={editingCase}
        onCancelEdit={() => setEditingCase(null)}
        onSubmitted={loadAll}
      />

      {/* Submitted Cases & Moderation Status */}
      <SubmittedCasesList
        cases={cases}
        loading={loading}
        onEdit={(item) => {
          setEditingCase(item);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onDeleted={loadAll}
      />
    </div>
  );
}
