"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Brush,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  RefreshCw,
  Scan,
  Wallet,
} from "lucide-react";
import {
  PageHeading,
  Panel,
  StatCard,
} from "@/components/dashboard/patient/PatientUI";
import {
  getPatientOverview,
  type PatientOverviewData,
} from "@/services/patientOverview";

function formatDoctorName(name: string) {
  const trimmed = name.trim();
  if (/^dr\.?\s/i.test(trimmed)) return trimmed;
  return `Dr. ${trimmed}`;
}

function formatPlanStatus(status: string) {
  return status.replace(/([a-z])([A-Z])/g, "$1 $2");
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function PatientDashboardPage() {
  const [data, setData] = useState<PatientOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getPatientOverview();
      setData(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load patient overview.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const patientName = data?.patient?.name ?? "";
  const allergies = data?.patient?.medicalIntake?.drugAllergies ?? null;
  const nextAppt = data?.nextAppointment ?? null;
  const kpis = data?.kpis;
  const activePlan = data?.activePlan ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageHeading
          title={
            loading
              ? "Welcome back"
              : patientName
                ? `Welcome back, ${patientName}!`
                : "Patient Overview"
          }
          description="Here's an overview of your dental health and upcoming care."
        />
        <button
          type="button"
          onClick={() => void loadOverview()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadOverview()}
            className="rounded-lg border border-rose-200 bg-white px-3 py-1 font-semibold text-rose-700 hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* S3: Medical Allergy Alert Pill */}
      {!loading && allergies && (
        <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>Medical Allergy Alert: {allergies}</span>
        </div>
      )}

      {/* S1: Next Confirmed Appointment Banner */}
      <section className="rounded-2xl bg-[#0F2942] p-6 text-white sm:p-8">
        {loading ? (
          <div className="h-40 animate-pulse rounded-xl bg-white/10" />
        ) : nextAppt ? (
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-teal-200">
                Your next appointment · {nextAppt.status}
              </span>

              <h2 className="mt-4 text-2xl font-bold">
                {nextAppt.appointmentServices.length > 0
                  ? nextAppt.appointmentServices
                      .map((s) => s.serviceName)
                      .join(", ")
                  : nextAppt.reason || "Dental Consultation"}
              </h2>

              <p className="mt-2 text-sm text-slate-300">
                {nextAppt.dentist?.name ?? "Assigned Dentist"}
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <CalendarDays size={17} />
                  {formatDate(nextAppt.appointmentDate)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={17} />
                  {formatTime(nextAppt.appointmentDate)}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/patient/appointments"
                  className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E]"
                >
                  View / Reschedule
                </Link>
                <Link
                  href="/patient/appointments"
                  className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Check In
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-300">Clinic Location</p>
              <div className="mt-4 flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-teal-300" />
                <div>
                  <p className="font-semibold">
                    {nextAppt.branch?.name ?? "Clinic Branch"}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {nextAppt.branch?.address ?? "Address not listed"}
                  </p>
                  {nextAppt.branch?.phone && (
                    <p className="mt-1 text-xs text-slate-400">
                      Tel: {nextAppt.branch.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">No Upcoming Appointments</h2>
              <p className="mt-1 text-sm text-slate-300">
                Schedule your next dental check-up or follow-up visit.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E]"
            >
              Book Appointment
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* S2: 4 KPI Tiles */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Visits"
          value={loading ? "—" : String(kpis?.totalVisits ?? 0)}
          detail="Completed visits"
          icon={CalendarDays}
        />
        <StatCard
          label="Treatment Progress"
          value={loading ? "—" : `${kpis?.activeTreatmentProgress ?? 0}%`}
          detail={activePlan ? activePlan.title : "No active plan"}
          icon={Activity}
        />
        <StatCard
          label="Pending Balance"
          value={
            loading
              ? "—"
              : `৳${Number(kpis?.pendingBalance ?? 0).toLocaleString("en-BD")}`
          }
          detail="Outstanding clinic dues"
          icon={Wallet}
        />
        <StatCard
          label="Next 6-Month Cleaning"
          value={
            loading
              ? "—"
              : kpis?.nextCleaningDueDate
                ? formatDate(kpis.nextCleaningDueDate)
                : "Not scheduled"
          }
          detail="Recommended hygiene recall"
          icon={Brush}
        />
      </div>

      {/* S3: Active Treatment Plan Milestone Bar */}
      {activePlan && (
        <Panel className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#0F2942]">
                Active Treatment Plan: {activePlan.title}
              </h2>
              <p className="text-xs text-slate-500">
                {formatDoctorName(activePlan.dentistName)} •{" "}
                {formatPlanStatus(activePlan.status)} •{" "}
                {activePlan.completedItems} of {activePlan.totalItems} procedures
                completed ({activePlan.progressPercent}%)
              </p>
            </div>
            <Link
              href="/patient/records"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline"
            >
              View Records
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#0D9488]"
              style={{ width: `${activePlan.progressPercent}%` }}
            />
          </div>
          {activePlan.items.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {activePlan.items.slice(0, 6).map((item) => (
                <span
                  key={item.id}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                    item.status === "Completed"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  {item.status === "Completed" && (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {item.procedureName}
                </span>
              ))}
            </div>
          )}
        </Panel>
      )}

      {/* S4: Recent Prescriptions & Latest Scans */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel className="p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0F2942]">
              <FileText size={18} className="text-[#0D9488]" />
              Recent Prescriptions
            </h2>
            <Link
              href="/patient/prescriptions"
              className="text-xs font-semibold text-[#0D9488] hover:underline"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1, 2].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          ) : !data || data.recentPrescriptions.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
              No prescriptions issued yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.recentPrescriptions.map((rx) => (
                <Link
                  key={rx.id}
                  href="/patient/prescriptions"
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 transition hover:border-[#0D9488]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0F2942]">
                      {rx.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {rx.dentistName} • {formatDate(rx.date)}
                    </p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D9488]">
                    {rx.medicineCount} med{rx.medicineCount === 1 ? "" : "s"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </Panel>

        <Panel className="p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0F2942]">
              <Scan size={18} className="text-[#0D9488]" />
              Latest X-Ray &amp; Scans
            </h2>
            <Link
              href="/patient/records"
              className="text-xs font-semibold text-[#0D9488] hover:underline"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1, 2].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          ) : !data || data.latestScans.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
              No diagnostic scans uploaded yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.latestScans.map((scan) => (
                <Link
                  key={scan.id}
                  href="/patient/records"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-[#0D9488]"
                >
                  <div className="flex items-center gap-3">
                    {scan.signedUrl && scan.mimeType !== "application/pdf" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={scan.signedUrl}
                        alt={scan.title}
                        className="h-11 w-14 rounded-lg border border-slate-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-14 items-center justify-center rounded-lg bg-teal-50 text-[#0D9488]">
                        <Scan size={18} />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[#0F2942]">
                        {scan.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDate(scan.recordedAt)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={15} className="text-slate-400" />
                </Link>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
