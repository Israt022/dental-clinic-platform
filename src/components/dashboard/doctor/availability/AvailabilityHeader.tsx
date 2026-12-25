"use client";

import { CalendarClock, RefreshCw } from "lucide-react";

interface AvailabilityHeaderProps {
    onRefresh: () => void;
    refreshing?: boolean;
}

export default function AvailabilityHeader({
    onRefresh,
    refreshing = false,
}: AvailabilityHeaderProps) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <div className="flex items-center gap-2">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <CalendarClock size={21} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-[#0F2942]">
                            Availability & Leave
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage your weekly working hours, breaks and time
                            off.
                        </p>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2942] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <RefreshCw
                    size={16}
                    className={refreshing ? "animate-spin" : ""}
                />
                Refresh
            </button>
        </div>
    );
}