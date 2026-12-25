"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AlertCircle, Receipt, RefreshCw } from "lucide-react";
import {
  getAdminBillingAppointments,
  getAdminCrmPatients,
  getAdminDailyReconciliation,
  type AdminBillingAppointment,
  type AdminCrmPatient,
  type AdminDailyReconciliation,
} from "@/services/adminBilling";
import { PatientCrmDirectory } from "@/components/dashboard/admin/billing/PatientCrmDirectory";
import { ChairsideCheckoutDesk } from "@/components/dashboard/admin/billing/ChairsideCheckoutDesk";
import { DailyReconciliationPanel } from "@/components/dashboard/admin/billing/DailyReconciliationPanel";

export default function AdminBillingPage() {
  const [search, setSearch] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [reconciliationDate, setReconciliationDate] = useState(() =>
    new Date().toISOString().slice(0, 10),
  );

  const [patients, setPatients] = useState<AdminCrmPatient[]>([]);
  const [appointments, setAppointments] = useState<AdminBillingAppointment[]>([]);
  const [reconciliation, setReconciliation] =
    useState<AdminDailyReconciliation | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setError(null);
    try {
      const [pts, appts, recon] = await Promise.all([
        getAdminCrmPatients(search),
        getAdminBillingAppointments(selectedPatientId ?? undefined),
        getAdminDailyReconciliation(reconciliationDate),
      ]);
      setPatients(pts);
      setAppointments(appts);
      setReconciliation(recon);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load Admin Billing & CRM.",
      );
    } finally {
      setLoading(false);
    }
  }, [search, selectedPatientId, reconciliationDate]);

  useEffect(() => {
    setLoading(true);
    void loadAll();
  }, [loadAll]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
            <Receipt className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy">
              Patient CRM &amp; Clinic Billing
            </h1>
            <p className="text-xs text-navy-muted">
              Chairside checkout, deposit deduction, and daily reconciliation synced with Patient Billing.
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

      {/* S3: Daily Reconciliation */}
      <DailyReconciliationPanel
        data={reconciliation}
        date={reconciliationDate}
        onDateChange={setReconciliationDate}
        loading={loading}
      />

      {/* S2: Chairside Checkout & Invoice Desk */}
      <ChairsideCheckoutDesk
        appointments={appointments}
        loading={loading}
        onSettled={loadAll}
      />

      {/* S1: Searchable Patient CRM Directory */}
      <PatientCrmDirectory
        patients={patients}
        loading={loading}
        search={search}
        onSearchChange={setSearch}
        selectedPatientId={selectedPatientId}
        onSelectPatient={setSelectedPatientId}
      />
    </div>
  );
}
