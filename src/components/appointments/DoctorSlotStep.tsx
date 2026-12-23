"use client";

import { Calendar, Clock, ShieldCheck, UserRound } from "lucide-react";
import { motion } from "motion/react";
import type { BookingAvailability } from "@/services/appointments";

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
  isLoadingAvailability: boolean;
  dateAvailability: Record<string, boolean>;
  isLoadingDateAvailability: boolean;

  selectedDoctorId: string;
  selectedDate: string;
  selectedSlotTime: string;
  availableDates: string[];
  availability: BookingAvailability | null;
  totalDurationMins: number;
  bufferMins: number;
  onSelectDoctor: (id: string) => void;
  onSelectDate: (date: string) => void;
  onSelectSlot: (time: string) => void;
  errorMessage?: string;
}

const PERIODS = [
  { key: "morning", label: "Morning" },
  { key: "afternoon", label: "Afternoon" },
  { key: "evening", label: "Evening" },
] as const;

function formatDate(dateString: string) {
  const date = new Date(`${dateString}T00:00:00+06:00`);

  return {
    day: date.toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "Asia/Dhaka",
    }),
    date: date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      timeZone: "Asia/Dhaka",
    }),
  };
}

function formatTime(dateString: string) {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  });
}

export function DoctorSlotStep({
  doctors = [],
  isLoadingDoctors = false,
  isLoadingAvailability = false,
  selectedDoctorId,
  selectedDate,
  selectedSlotTime,
  availableDates = [],
  availability,
  totalDurationMins,
  bufferMins,
  onSelectDoctor,
  onSelectDate,
  onSelectSlot,
  errorMessage,
  dateAvailability,
  isLoadingDateAvailability,
}: DoctorSlotStepProps) {
  return (
    <div className="space-y-6">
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
            No doctors available at this branch.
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

      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <div className="flex flex-col gap-2 border-b border-border-clinical pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <Calendar className="h-5 w-5 text-teal" strokeWidth={1.5} />
              2. Select Date &amp; Live Chair Slot
            </h2>
            <p className="mt-1 text-xs text-navy-muted tabular-nums">
              Estimated chair block: {totalDurationMins} min procedure +{" "}
              {bufferMins} min sanitization ={" "}
              <strong>{totalDurationMins + bufferMins} min</strong>
            </p>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-ice px-3 py-1 text-[11px] font-medium text-navy-muted ring-1 ring-border-clinical">
            <ShieldCheck
              className="h-3.5 w-3.5 text-teal"
              strokeWidth={1.5}
            />
            Live Availability
          </span>
        </div>

        {/* Choose another date */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label
            htmlFor="booking-date"
            className="text-sm font-semibold text-navy"
          >
            Choose another date
          </label>

          <input
            id="booking-date"
            type="date"
            value={selectedDate}
            min={new Date().toLocaleDateString("en-CA", {
              timeZone: "Asia/Dhaka",
            })}
            onChange={(event) => {
              if (event.target.value) {
                onSelectDate(event.target.value);
              }
            }}
            disabled={!selectedDoctorId}
            className="rounded-lg border border-border-clinical bg-white px-3 py-2 text-sm text-navy disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {availableDates.map((dateString) => {
            const date = formatDate(dateString);
            const isSelected = selectedDate === dateString;

            const hasAvailability = dateAvailability[dateString] === true;

            const isUnavailable =
              !isLoadingDateAvailability && !hasAvailability;

            return (
              <button
                key={dateString}
                type="button"
                disabled={!selectedDoctorId}
                onClick={() => onSelectDate(dateString)}
                className={`min-h-touch rounded-lg border px-4 py-2 text-left transition-colors disabled:cursor-not-allowed ${isSelected
                  ? "border-teal bg-mint text-navy"
                  : isUnavailable
                    ? "border-border-clinical bg-ice text-navy-muted/40"
                    : "border-border-clinical bg-ice text-navy-muted hover:border-teal/50"
                  }`}
              >
                <span className="block text-xs font-bold">{date.day}</span>
                <span className="block text-[11px] tabular-nums">
                  {date.date}
                </span>
              </button>
            );
          })}
        </div>


        {isLoadingAvailability ? (
          <div className="mt-6 rounded-lg bg-ice p-5 text-center text-sm text-navy-muted">
            Checking live chair availability...
          </div>
        ) : !selectedDoctorId ? (
          <p className="mt-6 text-sm text-navy-muted">
            Select a specialist to view available slots.
          </p>
        ) : !availability ? (
          <p className="mt-6 rounded-lg bg-ice p-5 text-center text-sm text-navy-muted">
            No availability data found for this date.
          </p>
        ) : (
          <motion.div
            key={`${selectedDoctorId}-${selectedDate}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-6 space-y-5"
          >
            {PERIODS.map(({ key, label }) => {
              const slots = availability.groupedSlots[key] ?? [];

              if (slots.length === 0) return null;

              return (
                <div key={key} className="space-y-2">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-muted">
                    <Clock
                      className="h-3.5 w-3.5 text-teal"
                      strokeWidth={1.5}
                    />
                    {label}
                  </h3>

                  <div className="flex flex-wrap gap-2.5">
                    {slots.map((slot) => {
                      const isSelected = selectedSlotTime === slot.startTime;
                      const isAvailable = slot.availableChairs.length > 0;

                      if (!isAvailable) {
                        return (
                          <span
                            key={slot.startTime}
                            aria-disabled="true"
                            className="inline-flex min-h-touch cursor-not-allowed items-center rounded-lg border border-border-clinical bg-ice px-4 text-xs font-medium text-navy-muted/45 line-through tabular-nums"
                          >
                            {formatTime(slot.startTime)}
                          </span>
                        );
                      }

                      return (
                        <motion.button
                          key={slot.startTime}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onSelectSlot(slot.startTime)}
                          aria-pressed={isSelected}
                          className={`min-h-touch rounded-lg border px-4 text-xs font-semibold tabular-nums transition-colors ${isSelected
                            ? "border-teal bg-teal text-canvas"
                            : "border-teal/35 bg-mint text-teal hover:bg-teal hover:text-canvas"
                            }`}
                        >
                          {formatTime(slot.startTime)}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {Object.values(availability.groupedSlots).every(
              (slots) => slots.length === 0
            ) && (
                <p className="rounded-lg bg-ice p-4 text-sm text-navy-muted">
                  No available slots for this date. Please choose another date.
                </p>
              )}
          </motion.div>
        )}

        {errorMessage && (
          <p role="alert" className="mt-4 text-xs font-semibold text-crimson">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}