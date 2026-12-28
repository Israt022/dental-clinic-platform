"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeftRight,
  Clock,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { DOCTORS } from "@/data/doctors";

interface BeforeAfterSliderItem {
  id: string;
  title: string;
  category?: string;
  serviceSlug?: string;
  doctorSlug?: string;
  diagnosis?: string | null;
  treatmentTime?: string;
  treatmentDuration?: string | null;
  procedureTags?: string[];
  demoConsentRefId?: string;
  consentRefId?: string;
  beforePlaceholderLabel?: string;
  afterPlaceholderLabel?: string;
  beforeImageUrl?: string | null;
  afterImageUrl?: string | null;
  dentist?: { name?: string | null } | null;
  service?: {
    name?: string | null;
    category?: string | null;
  } | null;
}

interface BeforeAfterSliderProps {
  item: BeforeAfterSliderItem;
  compact?: boolean;
}

export function BeforeAfterSlider({
  item,
  compact = false,
}: BeforeAfterSliderProps) {
  const [splitPercent, setSplitPercent] = useState(50);

  const doctor = item.doctorSlug
    ? DOCTORS.find((d) => d.slug === item.doctorSlug)
    : undefined;

  const dentistName = item.dentist?.name || doctor?.name;

  const category =
    item.service?.category || item.category || "Dental Treatment";

  const serviceName = item.service?.name;
  const duration = item.treatmentDuration || item.treatmentTime;

  const beforeImage =
    item.beforeImageUrl || "/images/cases/smile-before.jpg";

  const afterImage =
    item.afterImageUrl || "/images/cases/smile-after.jpg";

  const tags = Array.isArray(item.procedureTags)
    ? item.procedureTags
    : [];

  const hasConsent = Boolean(
    item.consentRefId || item.demoConsentRefId
  );

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg ${compact ? "rounded-2xl" : "rounded-3xl"
        }`}
    >
      {/* Comparison Images */}
      <div
        className={`relative overflow-hidden bg-slate-100 ${compact ? "aspect-[16/9]" : "aspect-[16/9]"
          }`}
      >
        <div className="absolute inset-0">
          <Image
            src={afterImage}
            alt={`After treatment: ${item.title}`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
          }}
        >
          <Image
            src={beforeImage}
            alt={`Before treatment: ${item.title}`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-between px-3">
          <span className="rounded-md bg-slate-950/75 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
            Before
          </span>
          <span className="rounded-md bg-teal-700/90 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
            After
          </span>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-md"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-teal-700 text-white shadow-lg">
            <ArrowLeftRight size={15} />
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={splitPercent}
          onChange={(event) =>
            setSplitPercent(Number(event.target.value))
          }
          aria-label={`Compare before and after images for ${item.title}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />

        <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/70 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
          Drag to compare
        </div>
      </div>

      {/* Information */}
      <div className={compact ? "p-4 sm:p-5" : "p-6 sm:p-7"}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-800">
            {category}
          </span>

          {hasConsent && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
              <ShieldCheck size={12} />
              Verified
            </span>
          )}
        </div>

        <h3
          className={`mt-3 font-bold leading-snug text-[#0F2942] transition-colors group-hover:text-teal-800 ${compact
            ? "line-clamp-2 text-base sm:text-lg"
            : "text-xl sm:text-2xl"
            }`}
        >
          {item.title}
        </h3>

        {item.diagnosis && (
          <p
            className={`mt-2 text-sm leading-6 text-slate-500 ${compact ? "line-clamp-2" : ""
              }`}
          >
            {item.diagnosis}
          </p>
        )}

        {(duration || serviceName) && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            {duration && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-teal-700" />
                {duration}
              </span>
            )}

            {serviceName && (
              <span className="inline-flex items-center gap-1.5">
                <Stethoscope size={14} className="text-teal-700" />
                {serviceName}
              </span>
            )}
          </div>
        )}

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.slice(0, compact ? 3 : undefined).map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-md bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {dentistName && (
          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="text-xs text-slate-500">
              Treated by{" "}
              <span className="font-semibold text-slate-800">
                Dr. {dentistName}
              </span>
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
