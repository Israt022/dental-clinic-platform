"use client";

import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

interface ScheduleToolbarProps {
    view: "day" | "week";
    selectedDate: Date;
    onViewChange: (view: "day" | "week") => void;
    onDateChange: (date: Date) => void;
}

export default function ScheduleToolbar({
    view,
    selectedDate,
    onViewChange,
    onDateChange,
}: ScheduleToolbarProps) {
    const changeDate = (days: number) => {
        const next = new Date(selectedDate);
        next.setDate(next.getDate() + days);
        onDateChange(next);
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <button
                    onClick={() => changeDate(view === "day" ? -1 : -7)}
                    className="flex size-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-50"
                    aria-label="Previous date"
                >
                    <ChevronLeft size={18} />
                </button>

                <button
                    onClick={() => onDateChange(new Date())}
                    className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-[#0F2942] hover:bg-gray-50"
                >
                    Today
                </button>

                <button
                    onClick={() => changeDate(view === "day" ? 1 : 7)}
                    className="flex size-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-50"
                    aria-label="Next date"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
                <CalendarDays size={17} />
                {selectedDate.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                })}
            </div>

            <div className="flex rounded-xl bg-gray-100 p-1">
                {(["day", "week"] as const).map((item) => (
                    <button
                        key={item}
                        onClick={() => onViewChange(item)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${view === item
                                ? "bg-white text-[#0F2942] shadow-sm"
                                : "text-gray-500 hover:text-[#0F2942]"
                            }`}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
}