"use client";

import { CalendarDays, Save } from "lucide-react";

import DayScheduleCard from "./DayScheduleCard";

import type { WeeklyShift } from "@/types/doctorAvailability";

interface WeeklyScheduleProps {
    shifts: WeeklyShift[];
    saving: boolean;
    onChange: (shifts: WeeklyShift[]) => void;
    onSave: () => void;
}

const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

export default function WeeklySchedule({
    shifts,
    saving,
    onChange,
    onSave,
}: WeeklyScheduleProps) {
    const updateDay = (dayOfWeek: number, dayShifts: WeeklyShift[]) => {
        onChange([
            ...shifts.filter((item) => item.dayOfWeek !== dayOfWeek),
            ...dayShifts,
        ]);
    };

    return (
        <section className="space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <CalendarDays size={20} />
                    </div>
                    <div>
                        <h2 className="font-bold text-[#0F2942]">
                            Weekly Schedule
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Set your recurring working hours for this branch.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onSave}
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Weekly Schedule"}
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {DAYS.map((day, index) => (
                    <DayScheduleCard
                        key={day}
                        dayOfWeek={index}
                        shifts={shifts.filter(
                            (item) => item.dayOfWeek === index,
                        )}
                        onChange={(dayShifts) =>
                            updateDay(index, dayShifts)
                        }
                    />
                ))}
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
                <p className="text-xs leading-5 text-blue-700">
                    <strong>Note:</strong> Your weekly schedule repeats every
                    week. Break periods are blocked from patient appointment
                    booking. Saving changes may generate reception alerts if
                    existing appointments are affected.
                </p>
            </div>
        </section>
    );
}