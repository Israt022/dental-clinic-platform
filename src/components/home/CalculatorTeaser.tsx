
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  calculateServicePrice,
  formatBDT,
  getDefaultSelection,
} from "@/lib/calculator";
import { getPublicDentalServices } from "@/services/cmsContent";
import type { CmsDentalService } from "@/services/cmsContent";

export function CalculatorTeaser() {
  const [services, setServices] = useState<CmsDentalService[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [months, setMonths] = useState(6);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadServices() {
      try {
        const data = await getPublicDentalServices();

        if (!mounted) return;

        const available = data
          .filter(
            (service) => service.isActive && service.isCalculatorEnabled
          )
          .slice(0, 5);

        setServices(available);
        setSelectedIds(available.slice(0, 2).map((service) => service.id));
      } catch (err) {
        console.error("Failed to load calculator preview:", err);
        if (mounted) setError(true);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadServices();

    return () => {
      mounted = false;
    };
  }, []);

  function toggleProcedure(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  const totals = useMemo(() => {
    return services.reduce(
      (acc, service) => {
        if (selectedIds.includes(service.id)) {
          const selection = getDefaultSelection(service);
          acc.total += calculateServicePrice(service, selection);
        }

        return acc;
      },
      { total: 0 }
    );
  }, [services, selectedIds]);

  const monthly = Math.ceil(totals.total / months);

  return (
    <section className="border-y border-border-clinical bg-ice py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-card border border-border-clinical bg-canvas p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <SectionHeading
              eyebrow="Cost Estimator Preview"
              title="Preview Your Treatment Fee Before You Book"
              description="Select treatments below to preview your estimated cost and monthly installment."
            />

            {loading ? (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-12 animate-pulse rounded-lg bg-ice"
                  />
                ))}
              </div>
            ) : error ? (
              <p className="rounded-lg bg-ice p-4 text-sm text-navy-muted">
                Unable to load treatment estimates right now.
              </p>
            ) : services.length === 0 ? (
              <p className="rounded-lg bg-ice p-4 text-sm text-navy-muted">
                No calculator-enabled treatments are currently available.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {services.map((service) => {
                  const active = selectedIds.includes(service.id);
                  const price = calculateServicePrice(
                    service,
                    getDefaultSelection(service)
                  );

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleProcedure(service.id)}
                      aria-pressed={active}
                      className={`flex min-h-touch items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${active
                          ? "border-teal bg-mint text-navy"
                          : "border-border-clinical bg-ice text-navy-muted hover:border-teal/50"
                        }`}
                    >
                      <span className="flex min-w-0 items-center gap-2 font-medium">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${active ? "text-teal" : "text-navy-muted/40"
                            }`}
                          strokeWidth={1.5}
                        />
                        <span className="truncate">{service.name}</span>
                      </span>

                      <span className="shrink-0 text-xs font-semibold tabular-nums text-navy">
                        {formatBDT(price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-card border border-border-clinical bg-navy p-6 text-canvas lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mint">
                <Calculator
                  className="h-4 w-4 text-teal"
                  strokeWidth={1.5}
                />
                Estimate Summary
              </span>

              <span className="rounded bg-navy-muted px-2 py-0.5 text-[11px] text-canvas/80 tabular-nums">
                {selectedIds.length} selected
              </span>
            </div>

            <div className="mt-5 border-b border-canvas/15 pb-5">
              <p className="text-xs text-canvas/75">
                Estimated Total
              </p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-canvas">
                {formatBDT(totals.total)}
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-canvas/80">
                <span>Installment Preview</span>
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
                onChange={(event) => setMonths(Number(event.target.value))}
                aria-label="Installment months"
                className="w-full accent-teal"
              />

              <p className="text-sm font-semibold text-mint tabular-nums">
                Approx. {formatBDT(monthly)} / month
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
