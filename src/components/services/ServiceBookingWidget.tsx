"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, CalendarCheck, Clock, MapPin } from "lucide-react";
import { CLINIC_BRANCHES } from "@/data/clinic";
import type { DentalService } from "@/types/clinic";

interface ServiceBookingWidgetProps {
  service: DentalService;
}

export function ServiceBookingWidget({ service }: ServiceBookingWidgetProps) {
  const router = useRouter();
  const [branchId, setBranchId] = useState(CLINIC_BRANCHES[0].id);
  const [date, setDate] = useState("2026-12-14");

  function handleContinue(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams({
      service: service.slug,
      branch: branchId,
      date,
    });
    router.push(`/book?${params.toString()}`);
  }

  return (
    <aside className="rounded-card border border-border-clinical bg-canvas p-5 shadow-sm lg:sticky lg:top-24">
      <span className="inline-flex rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
        Pre-Selected Treatment
      </span>
      <h3 className="mt-2 text-lg font-bold text-navy">{service.name}</h3>
      <p className="mt-1 text-xs text-navy-muted/75 tabular-nums">
        Demo Fee: From ${service.basePrice} • {service.durationMins} min +{" "}
        {service.bufferMins}m sanitization
      </p>

      <form onSubmit={handleContinue} className="mt-4 space-y-3.5">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
            <MapPin className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            Clinic Branch (Demo)
          </span>
          <select
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
            className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal"
          >
            {CLINIC_BRANCHES.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
            <Calendar className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            Preferred Date
          </span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal tabular-nums"
          />
        </label>

        <div className="rounded-lg border border-border-clinical bg-ice p-3 text-xs text-navy-muted">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
              Demo Booking Deposit
            </span>
            <span className="font-bold text-navy tabular-nums">
              {service.depositRequired > 0
                ? `$${service.depositRequired}`
                : "$0 (Pay at Clinic)"}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
        >
          <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
          <span>Continue to Live Slots</span>
        </button>
      </form>
    </aside>
  );
}
