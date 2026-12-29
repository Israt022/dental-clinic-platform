"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Info, RefreshCw, ShieldCheck } from "lucide-react";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface PublicApprovedCase {
  id: string;
  title: string;
  diagnosis: string | null;
  treatmentDuration: string | null;
  beforeImageUrl: string;
  afterImageUrl: string;
  consentRefId: string;
  procedureTags: string[];
  dentist: { id: string; name: string };
  service: { id: string; name: string; category: string } | null;
}

export default function CasesPage() {
  const [cases, setCases] = useState<PublicApprovedCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState("All Cases");

  const loadCases = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/public/content/cases`, {
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load clinical cases.");
      }
      setCases(Array.isArray(json.data) ? json.data : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load approved clinical cases.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCases();
  }, [loadCases]);

  const categories = useMemo(
    () => [
      "All Cases",
      ...Array.from(
        new Set(
          cases
            .map((item) => item.service?.category)
            .filter((val): val is string => Boolean(val)),
        ),
      ).sort((a, b) => a.localeCompare(b)),
    ],
    [cases],
  );

  const filteredCases = useMemo(() => {
    return category === "All Cases"
      ? cases
      : cases.filter((item) => item.service?.category === category);
  }, [cases, category]);

  return (
    <main className="min-h-screen bg-ice pb-16">
      {/* Hero Section */}
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Clinical Gallery
          </span>

          <h1 className="mt-3 max-w-2xl text-3xl font-bold text-navy sm:text-4xl">
            Explore Smile Transformations
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
            Approved before-and-after clinical cases submitted by our dental
            specialists with verified patient consent.
          </p>
        </div>
      </section>

      {/* Cases Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => {
              const isActive = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-teal text-white"
                      : "border border-border-clinical bg-canvas text-navy hover:border-teal"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => void loadCases()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-canvas px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </span>
            <button
              type="button"
              onClick={() => void loadCases()}
              className="rounded-lg border border-rose-200 bg-white px-3 py-1 font-semibold hover:bg-rose-100"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-border-clinical bg-canvas"
              />
            ))}
          </div>
        ) : filteredCases.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-clinical bg-canvas p-12 text-center">
            <p className="text-sm font-semibold text-navy">
              No approved clinical cases available yet
            </p>
            <p className="mt-1 text-xs text-navy-muted">
              Approved before-and-after cases will appear here once reviewed and
              published by our clinic team.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2">
            {filteredCases.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-2xl border border-border-clinical bg-canvas shadow-sm"
              >
                <BeforeAfterSlider item={item} />

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-semibold text-teal">
                      {item.service?.category ?? "Clinical Case"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-navy-muted">
                      <ShieldCheck className="h-3.5 w-3.5 text-teal" />
                      Consent: {item.consentRefId}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-navy">
                    {item.title}
                  </h2>

                  {item.diagnosis && (
                    <p className="mt-1.5 text-xs leading-6 text-navy-muted">
                      {item.diagnosis}
                    </p>
                  )}

                  {item.procedureTags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.procedureTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border-clinical bg-ice px-2 py-0.5 text-[11px] text-navy-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-clinical pt-4 text-xs">
                    <div className="text-navy-muted">
                      <span className="font-semibold text-navy">
                        {item.dentist.name}
                      </span>
                      {item.treatmentDuration
                        ? ` • ${item.treatmentDuration}`
                        : ""}
                    </div>
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-1 font-semibold text-teal hover:underline"
                    >
                      Book Consultation
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Consent & Ethics Notice */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-border-clinical bg-canvas p-5 text-xs leading-6 text-navy-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
          <p>
            Every published case requires verified written patient consent and
            clinical review prior to publication. Individual outcomes vary based
            on patient health and treatment plan.
          </p>
        </div>
      </section>
    </main>
  );
}
