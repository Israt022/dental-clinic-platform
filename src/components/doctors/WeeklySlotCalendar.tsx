"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import type { Doctor, SlotPeriod } from "@/types/clinic";

interface WeeklySlotCalendarProps {
  doctor: Doctor;
}

const PERIODS: SlotPeriod[] = ["Morning", "Afternoon", "Evening"];

export function WeeklySlotCalendar({ doctor }: WeeklySlotCalendarProps) {
  const router = useRouter();
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const activeDay =
    doctor.weeklySchedule[selectedDayIndex] ?? doctor.weeklySchedule[0];

  function handleSlotClick(time: string) {
    const params = new URLSearchParams({
      doctor: doctor.slug,
      branch: doctor.branchId,
      date: activeDay.dateLabel,
      time,
      step: "3",
    });
    router.push(`/book?${params.toString()}`);
  }

  return (
    <div className="rounded-card border border-border-clinical bg-canvas p-5 sm:p-6">
      <div className="flex flex-col gap-2 border-b border-border-clinical pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
            Interactive Weekly Slot Calendar (Demo)
          </span>
          <h2 className="mt-1 text-xl font-bold text-navy">
            Pick a Day &amp; Available Time Slot
          </h2>
        </div>
        <span className="text-xs text-navy-muted/75">
          Clicking an open slot launches Booking Step 3 pre-filled
        </span>
      </div>

      {/* Day Selector Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {doctor.weeklySchedule.map((day, idx) => {
          const isSelected = idx === selectedDayIndex;
          return (
            <button
              key={day.dateLabel}
              type="button"
              onClick={() => setSelectedDayIndex(idx)}
              className={`min-h-touch rounded-lg border px-4 py-2 text-left transition-colors ${
                isSelected
                  ? "border-teal bg-mint text-navy"
                  : "border-border-clinical bg-ice text-navy-muted hover:border-teal/50"
              }`}
            >
              <span className="block text-xs font-bold">{day.dayLabel}</span>
              <span className="block text-[11px] tabular-nums opacity-80">
                {day.dateLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Morning / Afternoon / Evening Slots */}
      <div className="mt-6 space-y-5">
        {PERIODS.map((period) => {
          const periodSlots = activeDay.slots.filter(
            (slot) => slot.period === period
          );
          if (periodSlots.length === 0) return null;

          return (
            <div key={period} className="space-y-2.5">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-muted">
                <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                {period}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {periodSlots.map((slot) =>
                  slot.isAvailable ? (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => handleSlotClick(slot.time)}
                      className="min-h-touch rounded-lg border border-teal/35 bg-mint px-4 text-xs font-semibold text-teal tabular-nums transition-colors hover:bg-teal hover:text-canvas"
                    >
                      {slot.time}
                    </button>
                  ) : (
                    <span
                      key={slot.id}
                      aria-disabled="true"
                      className="inline-flex min-h-touch cursor-not-allowed items-center rounded-lg border border-border-clinical bg-ice px-4 text-xs font-medium text-navy-muted/45 line-through tabular-nums"
                    >
                      {slot.time}
                    </span>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
