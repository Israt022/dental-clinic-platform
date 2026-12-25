
"use client";

import { useMemo, useState } from "react";
import {
    CalendarDays,
    CalendarOff,
} from "lucide-react";

import type { ReactNode } from "react";
import type { DentistLeave } from "@/types/doctorAvailability";

type AvailabilityTabsProps = {
    leaves: DentistLeave[];
    weeklyContent: ReactNode;
    leaveContent: ReactNode;
};

export default function AvailabilityTabs({
    leaves,
    weeklyContent,
    leaveContent,
}: AvailabilityTabsProps) {
    const [activeTab, setActiveTab] = useState<"weekly" | "leave">(
        "weekly",
    );

    const leaveStatus = useMemo(() => {
        const now = Date.now();

        const active = leaves.filter((leave) => {
            const start = new Date(leave.startAt).getTime();
            const end = new Date(leave.endAt).getTime();

            return start <= now && end >= now;
        }).length;

        const upcoming = leaves.filter(
            (leave) => new Date(leave.startAt).getTime() > now,
        ).length;

        return {
            total: leaves.length,
            active,
            upcoming,
        };
    }, [leaves]);

    return (
        <div className="space-y-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-2">
                <div className="grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab("weekly")}
                        className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${activeTab === "weekly"
                                ? "bg-[#0F2942] text-white shadow-sm"
                                : "text-gray-600 hover:bg-gray-50"
                            }`}
                    >
                        <CalendarDays size={17} />
                        Weekly Schedule
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("leave")}
                        className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${activeTab === "leave"
                                ? "bg-[#0F2942] text-white shadow-sm"
                                : "text-gray-600 hover:bg-gray-50"
                            }`}
                    >
                        <CalendarOff size={17} />
                        Leave Management

                        <span className={`min-w-6 rounded-full px-2 py-0.5 text-xs ${activeTab === "leave"
                                ? "bg-white/20 text-white"
                                : leaveStatus.total > 0
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-gray-100 text-gray-500"
                            }`}>
                            {leaveStatus.total}
                        </span>
                    </button>
                </div>
            </div>

            <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${leaveStatus.active > 0
                    ? "border-amber-200 bg-amber-50"
                    : "border-gray-200 bg-gray-50"
                }`}>
                <div className="flex items-center gap-3">
                    <div className={`flex size-9 items-center justify-center rounded-lg ${leaveStatus.active > 0
                            ? "bg-amber-100 text-amber-700"
                            : "bg-gray-200 text-gray-500"
                        }`}>
                        <CalendarOff size={18} />
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-[#0F2942]">
                            {leaveStatus.active > 0
                                ? "Currently on leave"
                                : leaveStatus.upcoming > 0
                                    ? "Upcoming leave scheduled"
                                    : "No active leave"}
                        </p>

                        <p className="text-xs text-gray-500">
                            {leaveStatus.total} total record(s)
                            {" · "}
                            {leaveStatus.upcoming} upcoming
                        </p>
                    </div>
                </div>

                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${leaveStatus.active > 0
                        ? "bg-amber-100 text-amber-700"
                        : "bg-gray-200 text-gray-600"
                    }`}>
                    {leaveStatus.active > 0 ? "On Leave" : "Available"}
                </span>
            </div>

            {activeTab === "weekly" && weeklyContent}
            {activeTab === "leave" && leaveContent}
        </div>
    );
}
