"use client";

import { Check } from "lucide-react";
import { motion } from "motion/react";

export interface BookingStepMeta {
  step: number;
  label: string;
}

export const BOOKING_STEPS: BookingStepMeta[] = [
  { step: 1, label: "Service & Branch" },
  { step: 2, label: "Doctor & Live Slot" },
  { step: 3, label: "Patient Details & Symptoms" },
  { step: 4, label: "Confirm & Deposit" },
];

interface StepProgressProps {
  currentStep: number;
  onStepSelect: (step: number) => void;
}

export function StepProgress({
  currentStep,
  onStepSelect,
}: StepProgressProps) {
  return (
    <nav aria-label="Booking progress" className="w-full">
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BOOKING_STEPS.map((item) => {
          const isCompleted = currentStep > item.step;
          const isCurrent = currentStep === item.step;
          const canNavigateBack = item.step < currentStep;

          return (
            <li key={item.step}>
              <button
                type="button"
                disabled={!canNavigateBack}
                onClick={() => canNavigateBack && onStepSelect(item.step)}
                aria-current={isCurrent ? "step" : undefined}
                className={`relative flex min-h-touch w-full items-center gap-2.5 rounded-card border px-3.5 py-2.5 text-left transition-colors ${
                  isCurrent
                    ? "border-teal bg-mint text-navy shadow-xs"
                    : isCompleted
                      ? "border-emerald/40 bg-canvas text-navy hover:border-teal"
                      : "cursor-default border-border-clinical bg-ice text-navy-muted/65"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                    isCurrent
                      ? "bg-teal text-canvas"
                      : isCompleted
                        ? "bg-emerald text-canvas"
                        : "bg-canvas text-navy-muted ring-1 ring-border-clinical"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  ) : (
                    item.step
                  )}
                </span>

                <div className="min-w-0">
                  <span className="block text-[11px] font-medium opacity-75">
                    Step 0{item.step}
                  </span>
                  <span className="block truncate text-xs font-bold">
                    {item.label}
                  </span>
                </div>

                {isCurrent && (
                  <motion.span
                    layoutId="booking-step-active"
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-teal"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
