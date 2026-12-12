"use client";

import { useState } from "react";
import { AlertTriangle, FileText, Phone, ShieldAlert, UserRound } from "lucide-react";

export interface PatientValidationErrors {
  patientName?: string;
  patientPhone?: string;
  patientEmail?: string;
  chiefComplaint?: string;
}

interface PatientDetailsStepProps {
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  chiefComplaint: string;
  painScale: number;
  hasMedicalAlert: boolean;
  errors: PatientValidationErrors;
  onChangeField: (
    field:
      | "patientName"
      | "patientPhone"
      | "patientEmail"
      | "chiefComplaint"
      | "painScale"
      | "hasMedicalAlert",
    value: string | number | boolean
  ) => void;
}

export function PatientDetailsStep({
  patientName,
  patientPhone,
  patientEmail,
  chiefComplaint,
  painScale,
  hasMedicalAlert,
  errors,
  onChangeField,
}: PatientDetailsStepProps) {
  const [authPreviewMode, setAuthPreviewMode] = useState<"guest-otp" | "signin">(
    "guest-otp"
  );

  return (
    <div className="space-y-6">
      {/* Visual-Only Guest OTP / Sign-In Selector (PDF P06 S4) */}
      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-navy">
              1. Guest Booking or Patient Sign-In (UI Preview Only)
            </h2>
            <p className="text-xs text-navy-muted/75">
              Visual layout only — no real OTP SMS or authentication is executed.
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-border-clinical bg-ice p-1">
            <button
              type="button"
              onClick={() => setAuthPreviewMode("guest-otp")}
              className={`min-h-touch rounded-md px-3 text-xs font-semibold transition-colors ${
                authPreviewMode === "guest-otp"
                  ? "bg-teal text-canvas"
                  : "text-navy-muted hover:text-navy"
              }`}
            >
              Fast Guest OTP (UI)
            </button>
            <button
              type="button"
              onClick={() => setAuthPreviewMode("signin")}
              className={`min-h-touch rounded-md px-3 text-xs font-semibold transition-colors ${
                authPreviewMode === "signin"
                  ? "bg-teal text-canvas"
                  : "text-navy-muted hover:text-navy"
              }`}
            >
              Patient Sign-In (UI)
            </button>
          </div>
        </div>

        {authPreviewMode === "signin" && (
          <div className="mt-4 rounded-lg border border-border-clinical bg-ice p-3.5 text-xs text-navy-muted">
            Patient authentication and portal linking are excluded from this
            Public/Guest frontend phase. Please continue using the Guest
            Details form below.
          </div>
        )}
      </div>

      {/* Patient Contact & Clinical Symptoms Form */}
      <div className="rounded-card border border-border-clinical bg-canvas p-5 space-y-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
          <UserRound className="h-5 w-5 text-teal" strokeWidth={1.5} />
          2. Patient Details &amp; Clinical Symptoms
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Full Name */}
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-navy">
              Full Name <span className="text-crimson">*</span>
            </span>
            <input
              type="text"
              value={patientName}
              onChange={(e) => onChangeField("patientName", e.target.value)}
              placeholder="e.g., Alex Morgan (Demo)"
              aria-invalid={Boolean(errors.patientName)}
              className={`min-h-touch w-full rounded-lg border bg-ice px-3.5 text-sm text-navy outline-none focus:border-teal ${
                errors.patientName ? "border-crimson" : "border-border-clinical"
              }`}
            />
            {errors.patientName && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.patientName}
              </p>
            )}
          </label>

          {/* Phone */}
          <label className="block">
            <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy">
              <Phone className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
              Mobile Phone (OTP Placeholder){" "}
              <span className="text-crimson">*</span>
            </span>
            <input
              type="tel"
              value={patientPhone}
              onChange={(e) => onChangeField("patientPhone", e.target.value)}
              placeholder="+1 (555) 010-1234"
              aria-invalid={Boolean(errors.patientPhone)}
              className={`min-h-touch w-full rounded-lg border bg-ice px-3.5 text-sm text-navy outline-none focus:border-teal tabular-nums ${
                errors.patientPhone ? "border-crimson" : "border-border-clinical"
              }`}
            />
            {errors.patientPhone && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.patientPhone}
              </p>
            )}
          </label>

          {/* Email */}
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-navy">
              Email Address <span className="text-crimson">*</span>
            </span>
            <input
              type="email"
              value={patientEmail}
              onChange={(e) => onChangeField("patientEmail", e.target.value)}
              placeholder="demo.patient@example.com"
              aria-invalid={Boolean(errors.patientEmail)}
              className={`min-h-touch w-full rounded-lg border bg-ice px-3.5 text-sm text-navy outline-none focus:border-teal ${
                errors.patientEmail ? "border-crimson" : "border-border-clinical"
              }`}
            />
            {errors.patientEmail && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.patientEmail}
              </p>
            )}
          </label>
        </div>

        {/* Chief Complaint */}
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy">
            <FileText className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            Chief Complaint / Reason for Visit{" "}
            <span className="text-crimson">*</span>
          </span>
          <textarea
            rows={3}
            value={chiefComplaint}
            onChange={(e) => onChangeField("chiefComplaint", e.target.value)}
            placeholder="Describe sensitivity, toothache, or routine checkup goals..."
            aria-invalid={Boolean(errors.chiefComplaint)}
            className={`w-full rounded-lg border bg-ice p-3.5 text-sm text-navy outline-none focus:border-teal ${
              errors.chiefComplaint
                ? "border-crimson"
                : "border-border-clinical"
            }`}
          />
          {errors.chiefComplaint && (
            <p role="alert" className="mt-1 text-xs font-medium text-crimson">
              {errors.chiefComplaint}
            </p>
          )}
        </label>

        {/* Pain Scale 1-10 */}
        <div className="rounded-card border border-border-clinical bg-ice p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-navy">
              Current Pain Scale (1 = None, 10 = Severe)
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-bold tabular-nums ${
                painScale >= 7
                  ? "bg-crimson/15 text-crimson"
                  : painScale >= 4
                    ? "bg-amber/15 text-amber"
                    : "bg-mint text-emerald"
              }`}
            >
              {painScale} / 10
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={painScale}
            onChange={(e) => onChangeField("painScale", Number(e.target.value))}
            aria-label="Current pain scale from 1 to 10"
            className="mt-3 w-full accent-teal"
          />
        </div>

        {/* Medical Alert Checkbox */}
        <label className="flex min-h-touch cursor-pointer items-start gap-3 rounded-card border border-amber/30 bg-ice p-4">
          <input
            type="checkbox"
            checked={hasMedicalAlert}
            onChange={(e) => onChangeField("hasMedicalAlert", e.target.checked)}
            className="mt-1 h-4 w-4 accent-teal"
          />
          <div className="text-xs leading-relaxed">
            <span className="flex items-center gap-1.5 font-bold text-navy">
              <ShieldAlert className="h-4 w-4 text-amber" strokeWidth={1.5} />
              Flag Medical Alert (Allergies, Blood Thinners, Diabetes, or
              Pregnancy)
            </span>
            <span className="mt-0.5 block text-navy-muted/80">
              In the full clinical workflow, this flags a visual alert for the
              treating dentist prior to chairside care.
            </span>
          </div>
        </label>

        <div className="flex items-center gap-2 text-xs text-navy-muted/75">
          <AlertTriangle className="h-3.5 w-3.5 text-amber" strokeWidth={1.5} />
          <span>
            Demo Mode: Entered details remain in browser memory only and are
            never sent to any server.
          </span>
        </div>
      </div>
    </div>
  );
}
