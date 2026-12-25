"use client";

import { useEffect, useState } from "react";
import { Clock3, X } from "lucide-react";

import BreakForm from "./BreakForm";
import type {
    ScheduleBreak,
    WeeklyShift,
} from "@/types/doctorAvailability";

interface ShiftFormModalProps {
    open: boolean;
    dayOfWeek: number;
    shift: WeeklyShift | null;
    onClose: () => void;
    onSave: (shift: WeeklyShift) => void;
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

function minuteToTime(value: number) {
    const hour = Math.floor(value / 60);
    const minute = value % 60;

    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function timeToMinute(value: string) {
    const [hour, minute] = value.split(":").map(Number);
    return hour * 60 + minute;
}

export default function ShiftFormModal({
    open,
    dayOfWeek,
    shift,
    onClose,
    onSave,
}: ShiftFormModalProps) {
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [breaks, setBreaks] = useState<ScheduleBreak[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!open) return;

        setStartTime(minuteToTime(shift?.startMinute ?? 9 * 60));
        setEndTime(minuteToTime(shift?.endMinute ?? 17 * 60));
        setBreaks(
            shift?.breaks.map((item) => ({ ...item })) ?? [],
        );
        setError("");
    }, [open, shift]);

    if (!open) return null;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        const startMinute = timeToMinute(startTime);
        const endMinute = timeToMinute(endTime);

        if (startMinute >= endMinute) {
            setError("End time must be later than start time.");
            return;
        }

        for (const item of breaks) {
            if (
                item.startMinute < startMinute ||
                item.endMinute > endMinute ||
                item.startMinute >= item.endMinute
            ) {
                setError("Every break must be inside the shift time.");
                return;
            }
        }

        for (let i = 0; i < breaks.length; i++) {
            for (let j = i + 1; j < breaks.length; j++) {
                if (
                    breaks[i].startMinute < breaks[j].endMinute &&
                    breaks[i].endMinute > breaks[j].startMinute
                ) {
                    setError("Break periods cannot overlap.");
                    return;
                }
            }
        }

        onSave({
            ...(shift?.id ? { id: shift.id } : {}),
            dayOfWeek,
            startMinute,
            endMinute,
            isActive: shift?.isActive ?? true,
            breaks: breaks.map((item) => ({
                startMinute: item.startMinute,
                endMinute: item.endMinute,
                label: item.label?.trim() || null,
            })),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                            <Clock3 size={19} />
                        </div>
                        <div>
                            <h2 className="font-bold text-[#0F2942]">
                                {shift ? "Edit Shift" : "Add Shift"}
                            </h2>
                            <p className="text-xs text-gray-500">
                                {DAYS[dayOfWeek]} · Weekly recurring schedule
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex size-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="max-h-[70vh] space-y-6 overflow-y-auto p-5">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-600">
                                    Shift starts
                                </label>
                                <input
                                    type="time"
                                    required
                                    value={startTime}
                                    onChange={(event) =>
                                        setStartTime(event.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-600">
                                    Shift ends
                                </label>
                                <input
                                    type="time"
                                    required
                                    value={endTime}
                                    onChange={(event) =>
                                        setEndTime(event.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                                />
                            </div>
                        </div>

                        <BreakForm
                            breaks={breaks}
                            onChange={setBreaks}
                        />

                        {error && (
                            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                                {error}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 border-t border-gray-100 px-5 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E]"
                        >
                            Save Shift
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}