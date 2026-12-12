"use client";

import Link from "next/link";
import { CalendarPlus, CheckCircle2, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import type { ClinicBranch, DentalService, Doctor } from "@/types/clinic";

interface DemoReceiptScreenProps {
  branch: ClinicBranch;
  doctor: Doctor | undefined;
  selectedServices: DentalService[];
  isGeneralExam: boolean;
  selectedDate: string;
  selectedSlotTime: string;
  totalDurationMins: number;
  bufferMins: number;
  patientName: string;
  paymentOption: "deposit" | "pay-at-clinic";
  onReset: () => void;
}

export function DemoReceiptScreen({
  branch,
  doctor,
  selectedServices,
  isGeneralExam,
  selectedDate,
  selectedSlotTime,
  totalDurationMins,
  bufferMins,
  patientName,
  paymentOption,
  onReset,
}: DemoReceiptScreenProps) {
  const treatmentTitle = isGeneralExam
    ? "General Exam & Consultation"
    : selectedServices.map((s) => s.name).join(", ");

  function handleDownloadDemoIcs() {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Serene Dental Care Demo//Public Frontend//EN",
      "BEGIN:VEVENT",
      "UID:demo-preview-appointment@example.com",
      "DTSTAMP:20261212T120000Z",
      "DTSTART:20261214T093000Z",
      "DTEND:20261214T101500Z",
      `SUMMARY:[DEMO PREVIEW] ${treatmentTitle}`,
      `LOCATION:${branch.name} - ${branch.address}`,
      `DESCRIPTION:Illustrative demo calendar file only. No real appointment was booked. Specialist: ${doctor?.name ?? "Demo Specialist"}.`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "demo-dental-appointment-preview.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-2xl rounded-card border border-teal/30 bg-canvas p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-emerald ring-1 ring-emerald/25">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <div>
          <span className="rounded-full bg-amber/15 px-2.5 py-0.5 text-[11px] font-bold text-amber">
            DEMO RECEIPT PREVIEW ONLY
          </span>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            Interactive Booking Preview Complete
          </h2>
        </div>
      </div>

      <p className="mt-4 rounded-lg border border-border-clinical bg-ice p-3.5 text-xs leading-relaxed text-navy-muted">
        <strong>Notice:</strong> This is an illustrative frontend demonstration.
        No real appointment has been scheduled, no slot has been locked, and no
        payment or SMS/email was sent.
      </p>

      <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-border-clinical pt-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs text-navy-muted/75">Patient (Demo)</dt>
          <dd className="font-semibold text-navy">{patientName}</dd>
        </div>
        <div>
          <dt className="text-xs text-navy-muted/75">Treatment(s)</dt>
          <dd className="font-semibold text-navy">{treatmentTitle}</dd>
        </div>
        <div>
          <dt className="text-xs text-navy-muted/75">Clinic Branch</dt>
          <dd className="font-semibold text-navy">{branch.name}</dd>
        </div>
        <div>
          <dt className="text-xs text-navy-muted/75">Specialist</dt>
          <dd className="font-semibold text-navy">
            {doctor?.name ?? "Demo Specialist"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-navy-muted/75">Selected Slot</dt>
          <dd className="font-semibold text-navy tabular-nums">
            {selectedDate} • {selectedSlotTime}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-navy-muted/75">
            Chair Block &amp; Payment Mode
          </dt>
          <dd className="font-semibold text-navy tabular-nums">
            {totalDurationMins}m + {bufferMins}m buffer •{" "}
            {paymentOption === "deposit" ? "Demo Deposit" : "Pay at Clinic"}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-border-clinical pt-5">
        <button
          type="button"
          onClick={handleDownloadDemoIcs}
          className="inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
        >
          <CalendarPlus className="h-4 w-4" strokeWidth={1.5} />
          <span>Download Sample .ics File</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-touch items-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-sm font-semibold text-navy hover:border-teal hover:text-teal"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
          <span>Start Another Demo Preview</span>
        </button>

        <Link
          href="/"
          className="inline-flex min-h-touch items-center px-3 text-sm font-semibold text-teal hover:text-teal-hover"
        >
          Return Home →
        </Link>
      </div>
    </motion.div>
  );
}
