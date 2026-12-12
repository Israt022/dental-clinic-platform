"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { CLINIC_BRANCHES, CLINIC_BRAND } from "@/data/clinic";
import { DENTAL_SERVICES } from "@/data/services";

export function HeroQuickBook() {
  const router = useRouter();
  const [selectedService, setSelectedService] = useState(
    DENTAL_SERVICES[0].slug
  );
  const [selectedBranch, setSelectedBranch] = useState(CLINIC_BRANCHES[0].id);
  const [selectedDate, setSelectedDate] = useState("2026-12-14");

  function handleQuickSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams({
      service: selectedService,
      branch: selectedBranch,
      date: selectedDate,
    });
    router.push(`/book?${params.toString()}`);
  }

  return (
    <section className="relative border-b border-border-clinical bg-ice pb-12 pt-8 sm:pb-16 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Full-Width Split Hero */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-mint px-3.5 py-1.5 text-xs font-semibold text-teal">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="tabular-nums">
                {CLINIC_BRAND.demoTrustMetric}
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Calm, Precision Dental Care Built Around Your Schedule
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-navy-muted/85">
              Explore transparent treatment pricing, inspect standardized
              Before &amp; After smile cases, and reserve live-style chair
              time slots with our specialists—all in one clinical platform.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/book"
                className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-canvas px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Estimate Treatment Cost</span>
              </Link>
            </div>
          </div>

          {/* Right 16:9 Clinic Hero Placeholder (PDF Sec 2.2) */}
          <div className="lg:col-span-6">
            <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-card border border-border-clinical bg-canvas p-6 text-center shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-teal ring-1 ring-teal/20">
                <ShieldCheck className="h-7 w-7" strokeWidth={1.5} />
              </span>
              <p className="mt-4 text-sm font-bold text-navy">
                16:9 Clinic Operatory &amp; 3D CBCT Hero Placeholder
              </p>
              <p className="mt-1 max-w-md text-xs text-navy-muted/75">
                Spec: 2400×1350px+ (5000K–5600K bright neutral daylight) sterile
                operatory &amp; digital scanner photography.
              </p>
            </div>
          </div>
        </div>

        {/* Floating Quick Slot Finder Bar (PDF P01 Sec 03) */}
        <form
          onSubmit={handleQuickSearch}
          className="mt-8 rounded-card border border-border-clinical bg-canvas p-4 shadow-sm sm:mt-10 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-navy">
              Quick Slot Finder (Demo Preview)
            </span>
            <span className="text-xs text-navy-muted/70">
              10-min sanitization buffer included
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Pick Treatment */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                <Stethoscope className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                Pick Treatment
              </span>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal"
              >
                {DENTAL_SERVICES.map((service) => (
                  <option key={service.id} value={service.slug}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Pick Branch */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                <MapPin className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                Pick Branch
              </span>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal"
              >
                {CLINIC_BRANCHES.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Pick Date */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                <Calendar className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                Pick Date
              </span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal tabular-nums"
              />
            </label>

            {/* Submit */}
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
              >
                <span>See Available Times</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
