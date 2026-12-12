"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight, Clock, ShieldCheck } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import type { BeforeAfterCase } from "@/types/clinic";

interface BeforeAfterSliderProps {
  item: BeforeAfterCase;
}

export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const [splitPercent, setSplitPercent] = useState(50);

  const doctor = DOCTORS.find((d) => d.slug === item.doctorSlug);

  return (
    <article className="overflow-hidden rounded-card border border-border-clinical bg-canvas">
      {/* 16:10 Exact Alignment Comparison Frame (PDF Section 2.2) */}
      <div className="relative aspect-[16/10] w-full select-none overflow-hidden bg-ice">
        {/* After Layer (Full Width) */}
        <div className="absolute inset-0 bg-mint">
          <Image
            src="/images/cases/smile-after.jpg"
            alt={`Illustrative demo after visual for ${item.title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Before Layer (Clipped by splitPercent) */}
        <div
          className="absolute inset-0 bg-ice"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <Image
            src="/images/cases/smile-before.jpg"
            alt={`Illustrative demo before visual for ${item.title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Illustrative Demo Notice */}
        <span className="pointer-events-none absolute left-3 top-3 rounded bg-navy/85 px-2 py-0.5 text-[10px] font-medium text-canvas">
          Illustrative Demo Visual
        </span>

        {/* Vertical Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-teal"
          style={{ left: `${splitPercent}%` }}
        >
          <span className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-teal bg-canvas text-teal shadow-sm">
            <ArrowLeftRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </div>

        {/* Accessible Range Input Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />

        {/* Corner Badges */}
        <span className="pointer-events-none absolute bottom-3 left-3 rounded bg-navy/85 px-2 py-0.5 text-[11px] font-semibold text-canvas">
          Before
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-teal/90 px-2 py-0.5 text-[11px] font-semibold text-canvas">
          After
        </span>
      </div>

      {/* Case Metadata */}
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-teal">
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-navy-muted/75 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            {item.treatmentTime}
          </span>
        </div>

        <div>
          <h3 className="text-base font-bold text-navy">{item.title}</h3>
          <p className="mt-1 text-xs text-navy-muted/80">{item.diagnosis}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {item.procedureTags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border-clinical bg-ice px-2 py-0.5 text-[11px] font-medium text-navy-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-clinical pt-3 text-xs">
          <span className="inline-flex items-center gap-1 text-navy-muted/70">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald" strokeWidth={1.5} />
            {item.demoConsentRefId}
          </span>
          {doctor && (
            <Link
              href={`/doctors/${doctor.slug}`}
              className="font-semibold text-teal hover:text-teal-hover"
            >
              {doctor.name} →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
