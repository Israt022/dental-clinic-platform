"use client";

import { Plus, Trash2 } from "lucide-react";
import type { ScheduleBreak } from "@/types/doctorAvailability";

interface BreakFormProps {
    breaks: ScheduleBreak[];
    onChange: (breaks: ScheduleBreak[]) => void;
}

function minuteToTime(value: number) {
    const hour = Math.floor(value / 60);
    const minute = value % 60;

    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function timeToMinute(value: string) {
    const [hour, minute] = value.split(":").map(Number);
    return hour * 60 + minute;
}

export default function BreakForm({
    breaks,
    onChange,
}: BreakFormProps) {
    const updateBreak = (
        index: number,
        changes: Partial<ScheduleBreak>,
    ) => {
        onChange(
            breaks.map((item, currentIndex) =>
                currentIndex === index
                    ? { ...item, ...changes }
                    : item,
            ),
        );
    };

    const addBreak = () => {
        onChange([
            ...breaks,
            {
                startMinute: 13 * 60,
                endMinute: 14 * 60,
                label: "Lunch Break",
            },
        ]);
    };

    const removeBreak = (index: number) => {
        onChange(breaks.filter((_, currentIndex) => currentIndex !== index));
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-[#0F2942]">
                        Breaks
                    </h3>
                    <p className="text-xs text-gray-500">
                        Lunch, sterilization or other blocked time.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={addBreak}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-100"
                >
                    <Plus size={14} />
                    Add break
                </button>
            </div>

            {breaks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-200 px-4 py-5 text-center text-xs text-gray-400">
                    No breaks added.
                </div>
            ) : (
                <div className="space-y-3">
                    {breaks.map((item, index) => (
                        <div
                            key={item.id ?? index}
                            className="grid grid-cols-1 gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 sm:grid-cols-[1fr_1fr_1fr_auto]"
                        >
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-500">
                                    Break name
                                </label>
                                <input
                                    type="text"
                                    value={item.label ?? ""}
                                    onChange={(event) =>
                                        updateBreak(index, {
                                            label: event.target.value,
                                        })
                                    }
                                    placeholder="Lunch Break"
                                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-500">
                                    Start
                                </label>
                                <input
                                    type="time"
                                    value={minuteToTime(item.startMinute)}
                                    onChange={(event) =>
                                        updateBreak(index, {
                                            startMinute: timeToMinute(
                                                event.target.value,
                                            ),
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-500">
                                    End
                                </label>
                                <input
                                    type="time"
                                    value={minuteToTime(item.endMinute)}
                                    onChange={(event) =>
                                        updateBreak(index, {
                                            endMinute: timeToMinute(
                                                event.target.value,
                                            ),
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div className="flex items-end">
                                <button
                                    type="button"
                                    onClick={() => removeBreak(index)}
                                    aria-label="Remove break"
                                    className="flex size-9 items-center justify-center rounded-lg text-red-500 hover:bg-red-50"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}