"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const TEASER_PROCEDURES = [
  { id: "cleaning", label: "Ultrasonic Cleaning & Exam", min: 85, max: 110 },
  { id: "xray", label: "3D CBCT / Digital X-Ray Scan", min: 45, max: 75 },
  { id: "filling", label: "Composite Filling (Per Tooth)", min: 95, max: 145 },
  { id: "whitening", label: "In-Clinic Enamel Whitening", min: 260, max: 320 },
  { id: "rct", label: "Root Canal Therapy", min: 280, max: 360 },
] as const;

export function CalculatorTeaser() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "cleaning",
    "xray",
  ]);
  const [months, setMonths] = useState<number>(6);

  function toggleProcedure(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const totals = TEASER_PROCEDURES.reduce(
    (acc, item) => {
      if (selectedIds.includes(item.id)) {
        acc.min += item.min;
        acc.max += item.max;
      }
      return acc;
    },
    { min: 0, max: 0 }
  );

  const monthlyMin = Math.round(totals.min / months);
  const monthlyMax = Math.round(totals.max / months);

  return (
    <section className="border-y border-border-clinical bg-ice py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-card border border-border-clinical bg-canvas p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive Procedure Toggles */}
          <div className="space-y-5 lg:col-span-7">
            <SectionHeading
              eyebrow="Cost Estimator Preview"
              title="Preview Your Treatment Fee Before You Book"
              description="Toggle common procedures below for an instant demo fee range and 0% monthly installment preview."
            />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {TEASER_PROCEDURES.map((proc) => {
                const active = selectedIds.includes(proc.id);
                return (
                  <button
                    key={proc.id}
                    type="button"
                    onClick={() => toggleProcedure(proc.id)}
                    aria-pressed={active}
                    className={`flex min-h-touch items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? "border-teal bg-mint text-navy"
                        : "border-border-clinical bg-ice text-navy-muted hover:border-teal/50"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-teal" : "text-navy-muted/40"
                        }`}
                        strokeWidth={1.5}
                      />
                      <span>{proc.label}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-navy">
                      ${proc.min}–${proc.max}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Quote Output */}
          <div className="rounded-card border border-border-clinical bg-navy p-6 text-canvas lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mint">
                <Calculator className="h-4 w-4 text-teal" strokeWidth={1.5} />
                Demo Estimate Summary
              </span>
              <span className="rounded bg-navy-muted px-2 py-0.5 text-[11px] text-canvas/80 tabular-nums">
                {selectedIds.length} selected
              </span>
            </div>

            <div className="mt-5 border-b border-canvas/15 pb-5">
              <p className="text-xs text-canvas/75">Estimated Total Range</p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-canvas">
                ${totals.min} – ${totals.max}
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-canvas/80">
                <span>0% Installment Split</span>
                <span className="font-semibold text-mint tabular-nums">
                  {months} Months
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={12}
                step={3}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                aria-label="Installment months"
                className="w-full accent-teal"
              />
              <p className="text-sm font-semibold text-mint tabular-nums">
                Approx. ${monthlyMin} – ${monthlyMax} / month
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/calculator"
                className="inline-flex min-h-touch flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
              >
                <span>Full Calculator</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/book"
                className="inline-flex min-h-touch items-center justify-center rounded-lg border border-canvas/25 px-4 text-sm font-semibold text-canvas transition-colors hover:bg-navy-muted"
              >
                Book Visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
