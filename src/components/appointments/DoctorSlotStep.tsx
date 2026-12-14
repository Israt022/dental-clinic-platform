"use client";

import { Calendar, Clock, ShieldCheck, UserRound } from "lucide-react";
import { motion } from "motion/react";
import { DOCTORS } from "@/data/doctors";
import type { SlotPeriod } from "@/types/clinic";

const PERIODS: SlotPeriod[] = ["Morning", "Afternoon", "Evening"];

interface Dentist {
  id: string;
  name: string;
  avatar: string | null;
  email: string | null;
  phone: string | null;
}

interface DoctorSlotStepProps {
  doctors: Dentist[];
  isLoadingDoctors: boolean;
  selectedDoctorId: string;
  selectedDate: string;
  selectedSlotTime: string;
  totalDurationMins: number;
  bufferMins: number;
  onSelectDoctor: (id: string) => void;
  onSelectDate: (date: string) => void;
  onSelectSlot: (time: string) => void;
  errorMessage?: string;
}

export function DoctorSlotStep({
  doctors,
  isLoadingDoctors,
  selectedDoctorId,
  selectedDate,
  selectedSlotTime,
  totalDurationMins,
  bufferMins,
  onSelectDoctor,
  onSelectDate,
  onSelectSlot,
  errorMessage,
}: DoctorSlotStepProps) {

  const scheduleDoctor = DOCTORS[0];

  const activeDay =
    scheduleDoctor.weeklySchedule.find(
      (day) => day.dateLabel === selectedDate
    ) ?? scheduleDoctor.weeklySchedule[0];

  return (
    <div className="space-y-6">
      {/* Doctor Selection */}
      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
          <UserRound className="h-5 w-5 text-teal" strokeWidth={1.5} />
          1. Choose Specialist
        </h2>

        {isLoadingDoctors ? (
          <p className="mt-4 text-sm text-navy-muted">
            Loading doctors...
          </p>
        ) : doctors.length === 0 ? (
          <p className="mt-4 text-sm text-crimson">
            No doctors available.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {doctors.map((doc) => {
              const active = selectedDoctorId === doc.id;

              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onSelectDoctor(doc.id)}
                  aria-pressed={active}
                  className={`min-h-touch rounded-card border p-4 text-left transition-colors ${active
                    ? "border-teal bg-mint"
                    : "border-border-clinical bg-ice hover:border-teal/50"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    {doc.avatar ? (
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mint text-teal">
                        <UserRound className="h-5 w-5" />
                      </div>
                    )}

                    <span className="text-sm font-bold text-navy">
                      {doc.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Date & Mock Live Slot Grid */}
      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <div className="flex flex-col gap-2 border-b border-border-clinical pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <Calendar className="h-5 w-5 text-teal" strokeWidth={1.5} />
              2. Select Date &amp; Illustrative Chair Slot
            </h2>
            <p className="mt-1 text-xs text-navy-muted/80 tabular-nums">
              Estimated chair block: {totalDurationMins} min procedure +{" "}
              {bufferMins} min sanitization ={" "}
              <strong>{totalDurationMins + bufferMins} min</strong> (Demo UI)
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-ice px-3 py-1 text-[11px] font-medium text-navy-muted ring-1 ring-border-clinical">
            <ShieldCheck className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            Frontend Mock Slots Only
          </span>
        </div>

        {/* Date Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {scheduleDoctor.weeklySchedule.map((day) => {
            const isSelected = activeDay.dateLabel === day.dateLabel;
            return (
              <button
                key={day.dateLabel}
                type="button"
                onClick={() => {
                  onSelectDate(day.dateLabel);
                  onSelectSlot("");
                }}
                className={`min-h-touch rounded-lg border px-4 py-2 text-left transition-colors ${isSelected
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

        {/* Morning / Afternoon / Evening Slot Groups */}
        <motion.div
          key={`${selectedDoctorId}-${activeDay.dateLabel}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 space-y-5"
        >
          {PERIODS.map((period) => {
            const periodSlots = activeDay.slots.filter(
              (slot) => slot.period === period
            );
            if (periodSlots.length === 0) return null;

            return (
              <div key={period} className="space-y-2">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-muted">
                  <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                  {period}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {periodSlots.map((slot) => {
                    const isSelected = selectedSlotTime === slot.time;

                    if (!slot.isAvailable) {
                      return (
                        <span
                          key={slot.id}
                          aria-disabled="true"
                          className="inline-flex min-h-touch cursor-not-allowed items-center rounded-lg border border-border-clinical bg-ice px-4 text-xs font-medium text-navy-muted/45 line-through tabular-nums"
                        >
                          {slot.time}
                        </span>
                      );
                    }

                    return (
                      <motion.button
                        key={slot.id}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onSelectSlot(slot.time)}
                        aria-pressed={isSelected}
                        className={`min-h-touch rounded-lg border px-4 text-xs font-semibold tabular-nums transition-colors ${isSelected
                          ? "border-teal bg-teal text-canvas"
                          : "border-teal/35 bg-mint text-teal hover:bg-teal hover:text-canvas"
                          }`}
                      >
                        {slot.time}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </motion.div>

        {errorMessage && (
          <p role="alert" className="mt-4 text-xs font-semibold text-crimson">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}
