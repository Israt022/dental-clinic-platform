"use client";

import { Calendar, Clock, CreditCard, MapPin, ShieldCheck, UserRound } from "lucide-react";
import type { ClinicBranch, DentalService, Doctor } from "@/types/clinic";

interface BookingSummaryCardProps {
  selectedServices: DentalService[];
  isGeneralExam: boolean;
  branch: ClinicBranch;
  doctor: Doctor | undefined;
  selectedDate: string;
  selectedSlotTime: string;
  totalDurationMins: number;
  bufferMins: number;
  totalBasePrice: number;
  totalDeposit: number;
  paymentOption: "deposit" | "pay-at-clinic";
  onChangePaymentOption: (option: "deposit" | "pay-at-clinic") => void;
  showPaymentToggle: boolean;
}

export function BookingSummaryCard({
  selectedServices,
  isGeneralExam,
  branch,
  doctor,
  selectedDate,
  selectedSlotTime,
  totalDurationMins,
  bufferMins,
  totalBasePrice,
  totalDeposit,
  paymentOption,
  onChangePaymentOption,
  showPaymentToggle,
}: BookingSummaryCardProps) {
  return (
    <aside className="rounded-card border border-border-clinical bg-canvas p-5 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-center justify-between border-b border-border-clinical pb-3">
        <h3 className="text-base font-bold text-navy">
          Appointment Summary (Demo)
        </h3>
        <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
          UI Preview
        </span>
      </div>

      <div className="mt-4 space-y-3 text-xs">
        {/* Treatments */}
        <div>
          <span className="font-semibold text-navy-muted/75">Treatment(s)</span>
          {isGeneralExam ? (
            <p className="mt-0.5 font-semibold text-navy">
              General Exam &amp; Consultation
            </p>
          ) : selectedServices.length > 0 ? (
            <ul className="mt-1 space-y-1">
              {selectedServices.map((srv) => (
                <li
                  key={srv.id}
                  className="flex items-center justify-between font-semibold text-navy"
                >
                  <span>{srv.name}</span>
                  <span className="tabular-nums">${srv.basePrice}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-0.5 text-navy-muted/65">None selected yet</p>
          )}
        </div>

        {/* Branch */}
        <div className="flex items-start gap-2 pt-1">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={1.5} />
          <div>
            <span className="block text-navy-muted/75">Branch</span>
            <span className="font-semibold text-navy">{branch.name}</span>
          </div>
        </div>

        {/* Doctor */}
        <div className="flex items-start gap-2">
          <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={1.5} />
          <div>
            <span className="block text-navy-muted/75">Specialist</span>
            <span className="font-semibold text-navy">
              {doctor ? doctor.name : "Not selected yet"}
            </span>
          </div>
        </div>

        {/* Date & Time */}
        <div className="flex items-start gap-2">
          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={1.5} />
          <div>
            <span className="block text-navy-muted/75">Date &amp; Slot</span>
            <span className="font-semibold text-navy tabular-nums">
              {selectedSlotTime
                ? `${selectedDate} • ${selectedSlotTime}`
                : "Select a slot in Step 2"}
            </span>
          </div>
        </div>

        {/* Duration */}
        <div className="flex items-start gap-2">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={1.5} />
          <div>
            <span className="block text-navy-muted/75">Chair Duration</span>
            <span className="font-semibold text-navy tabular-nums">
              {totalDurationMins} min + {bufferMins} min sanitization
            </span>
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="mt-4 space-y-2 border-t border-border-clinical pt-4 text-xs">
        <div className="flex items-center justify-between text-navy-muted">
          <span>Demo Estimated Fee</span>
          <span className="font-bold text-navy tabular-nums">
            ${totalBasePrice}
          </span>
        </div>
        <div className="flex items-center justify-between text-navy-muted">
          <span>Suggested Demo Deposit</span>
          <span className="font-bold text-teal tabular-nums">
            {totalDeposit > 0 ? `$${totalDeposit}` : "$0 (No deposit)"}
          </span>
        </div>
      </div>

      {/* Payment Option Demo Toggle (Step 4) */}
      {showPaymentToggle && (
        <div className="mt-4 space-y-2 border-t border-border-clinical pt-4">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-navy">
            <CreditCard className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            Payment Mode (Demo UI Only)
          </span>
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => onChangePaymentOption("deposit")}
              aria-pressed={paymentOption === "deposit"}
              className={`min-h-touch rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                paymentOption === "deposit"
                  ? "border-teal bg-mint font-semibold text-navy"
                  : "border-border-clinical bg-ice text-navy-muted"
              }`}
            >
              Demo Deposit Preview (${totalDeposit}) — Stripe / SSLCommerz /
              bKash / Nagad
            </button>
            <button
              type="button"
              onClick={() => onChangePaymentOption("pay-at-clinic")}
              aria-pressed={paymentOption === "pay-at-clinic"}
              className={`min-h-touch rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                paymentOption === "pay-at-clinic"
                  ? "border-teal bg-mint font-semibold text-navy"
                  : "border-border-clinical bg-ice text-navy-muted"
              }`}
            >
              Pay at Clinic Desk (Zero Upfront Demo)
            </button>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-4 flex items-start gap-2 rounded-lg bg-ice p-3 text-[11px] leading-relaxed text-navy-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={1.5} />
        <span>
          <strong>Demo Disclaimer:</strong> No real slot lock, SMS OTP, or
          payment transaction occurs in this frontend-only phase.
        </span>
      </div>
    </aside>
  );
}
