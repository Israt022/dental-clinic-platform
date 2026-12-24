"use client";

import {
  FileText,
  Phone,
  ShieldAlert,
  UserRound,
  LogIn,
  UserPlus,
} from "lucide-react";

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
  bookingMode: "patient" | "guest";
  onBookingModeChange: (mode: "patient" | "guest") => void;
  isAuthenticated: boolean;
  onPatientLogin: () => void;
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
  bookingMode,
  onBookingModeChange,
  isAuthenticated,
  onPatientLogin,
}: PatientDetailsStepProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <h2 className="text-lg font-bold text-navy">
          Booking As
        </h2>

        {isAuthenticated ? (
          <p className="mt-2 text-sm text-emerald">
            <UserRound className="mr-1 inline h-4 w-4" />
            Logged in as an existing patient.
          </p>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onBookingModeChange("patient")}
                className={`rounded-lg border p-3 text-sm font-semibold ${bookingMode === "patient"
                  ? "border-teal bg-teal/5 text-teal"
                  : "border-border-clinical text-navy"
                  }`}
              >
                <LogIn className="mx-auto mb-2 h-5 w-5" />
                Existing Patient
              </button>

              <button
                type="button"
                onClick={() => onBookingModeChange("guest")}
                className={`rounded-lg border p-3 text-sm font-semibold ${bookingMode === "guest"
                  ? "border-teal bg-teal/5 text-teal"
                  : "border-border-clinical text-navy"
                  }`}
              >
                <UserPlus className="mx-auto mb-2 h-5 w-5" />
                Guest Booking
              </button>
            </div>

            {bookingMode === "patient" && (
              <button
                type="button"
                onClick={onPatientLogin}
                className="mt-4 text-sm font-semibold text-teal underline"
              >
                Login with Email/Password or Phone OTP
              </button>
            )}
          </>
        )}
      </div>
      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <h2 className="text-lg font-bold text-navy">
          Patient Details &amp; Clinical Symptoms
        </h2>
        <p className="mt-1 text-xs text-navy-muted">
          Provide your contact information and details about your visit.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-navy">
              Full Name <span className="text-crimson">*</span>
            </span>
            <input
              type="text"
              value={patientName}
              onChange={(e) =>
                onChangeField("patientName", e.target.value)
              }
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.patientName)}
              className={`min-h-touch w-full rounded-lg border bg-ice px-3.5 text-sm text-navy outline-none focus:border-teal ${errors.patientName
                ? "border-crimson"
                : "border-border-clinical"
                }`}
            />
            {errors.patientName && (
              <p role="alert" className="mt-1 text-xs text-crimson">
                {errors.patientName}
              </p>
            )}
          </label>

          <label className="block">
            <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy">
              <Phone className="h-3.5 w-3.5 text-teal" />
              Mobile Phone <span className="text-crimson">*</span>
            </span>
            <input
              type="tel"
              value={patientPhone}
              onChange={(e) =>
                onChangeField("patientPhone", e.target.value)
              }
              placeholder="+8801XXXXXXXXX"
              aria-invalid={Boolean(errors.patientPhone)}
              className={`min-h-touch w-full rounded-lg border bg-ice px-3.5 text-sm text-navy outline-none focus:border-teal ${errors.patientPhone
                ? "border-crimson"
                : "border-border-clinical"
                }`}
            />
            {errors.patientPhone && (
              <p role="alert" className="mt-1 text-xs text-crimson">
                {errors.patientPhone}
              </p>
            )}
          </label>

          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-navy">
              Email Address
            </span>
            <input
              type="email"
              value={patientEmail}
              onChange={(e) =>
                onChangeField("patientEmail", e.target.value)
              }
              placeholder="your@email.com"
              aria-invalid={Boolean(errors.patientEmail)}
              className={`min-h-touch w-full rounded-lg border bg-ice px-3.5 text-sm text-navy outline-none focus:border-teal ${errors.patientEmail
                ? "border-crimson"
                : "border-border-clinical"
                }`}
            />
            {errors.patientEmail && (
              <p role="alert" className="mt-1 text-xs text-crimson">
                {errors.patientEmail}
              </p>
            )}
          </label>
        </div>
      </div>

      <div className="space-y-5 rounded-card border border-border-clinical bg-canvas p-5">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy">
            <FileText className="h-3.5 w-3.5 text-teal" />
            Chief Complaint / Reason for Visit
            <span className="text-crimson">*</span>
          </span>
          <textarea
            rows={3}
            value={chiefComplaint}
            onChange={(e) =>
              onChangeField("chiefComplaint", e.target.value)
            }
            placeholder="Describe your symptoms or reason for visiting..."
            aria-invalid={Boolean(errors.chiefComplaint)}
            className={`w-full rounded-lg border bg-ice p-3.5 text-sm text-navy outline-none focus:border-teal ${errors.chiefComplaint
              ? "border-crimson"
              : "border-border-clinical"
              }`}
          />
          {errors.chiefComplaint && (
            <p role="alert" className="mt-1 text-xs text-crimson">
              {errors.chiefComplaint}
            </p>
          )}
        </label>

        <div className="rounded-card border border-border-clinical bg-ice p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-navy">
              Current Pain Scale (1 = None, 10 = Severe)
            </span>
            <span className="rounded-full bg-mint px-2.5 py-0.5 font-bold text-emerald">
              {painScale} / 10
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={painScale}
            onChange={(e) =>
              onChangeField("painScale", Number(e.target.value))
            }
            aria-label="Current pain scale"
            className="mt-3 w-full accent-teal"
          />
        </div>

        <label className="flex min-h-touch cursor-pointer items-start gap-3 rounded-card border border-amber/30 bg-ice p-4">
          <input
            type="checkbox"
            checked={hasMedicalAlert}
            onChange={(e) =>
              onChangeField("hasMedicalAlert", e.target.checked)
            }
            className="mt-1 h-4 w-4 accent-teal"
          />
          <div className="text-xs leading-relaxed">
            <span className="flex items-center gap-1.5 font-bold text-navy">
              <ShieldAlert className="h-4 w-4 text-amber" />
              Medical Alert
            </span>
            <span className="mt-0.5 block text-navy-muted">
              Allergies, blood thinners, diabetes, pregnancy, or
              other important medical information.
            </span>
          </div>
        </label>
      </div>
    </div>
  );
}
