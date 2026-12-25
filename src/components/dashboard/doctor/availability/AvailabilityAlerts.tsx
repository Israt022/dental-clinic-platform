"use client";

import { useState } from "react";
import {
    AlertTriangle,
    Bell,
    Check,
    ChevronDown,
    ChevronUp,
    RefreshCw,
} from "lucide-react";

import type { ReceptionAlert } from "@/types/doctorAvailability";

interface AvailabilityAlertsProps {
    alerts: ReceptionAlert[];
    loading: boolean;
    onRefresh: () => void;
    onMarkRead: (id: string) => void;
    markingId: string | null;
}

function formatDate(value: string) {
    return new Date(value).toLocaleString("en-GB", {
        timeZone: "Asia/Dhaka",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function AvailabilityAlerts({
    alerts,
    loading,
    onRefresh,
    onMarkRead,
    markingId,
}: AvailabilityAlertsProps) {
    const [expanded, setExpanded] = useState(true);

    return (
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                    type="button"
                    onClick={() => setExpanded((value) => !value)}
                    className="flex items-center gap-3 text-left"
                >
                    <div className="flex size-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                        <Bell size={19} />
                    </div>
                    <div>
                        <h2 className="font-bold text-[#0F2942]">
                            Reception Alerts
                            {alerts.length > 0 && (
                                <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">
                                    {alerts.length}
                                </span>
                            )}
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Appointment changes requiring reception review.
                        </p>
                    </div>
                    {expanded ? (
                        <ChevronUp size={17} className="text-gray-400" />
                    ) : (
                        <ChevronDown size={17} className="text-gray-400" />
                    )}
                </button>

                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 sm:self-auto"
                >
                    <RefreshCw
                        size={14}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh alerts
                </button>
            </div>

            {expanded && (
                <div className="space-y-3 p-5">
                    {loading ? (
                        <div className="py-8 text-center text-sm text-gray-400">
                            Loading reception alerts...
                        </div>
                    ) : alerts.length === 0 ? (
                        <div className="py-8 text-center">
                            <Check
                                size={28}
                                className="mx-auto text-emerald-500"
                            />
                            <p className="mt-2 text-sm font-semibold text-[#0F2942]">
                                All caught up
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                                There are no unread availability alerts.
                            </p>
                        </div>
                    ) : (
                        alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className="flex flex-col gap-3 rounded-xl border border-orange-100 bg-orange-50/50 p-4 sm:flex-row sm:items-start sm:justify-between"
                            >
                                <div className="flex gap-3">
                                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-700">
                                        <AlertTriangle size={16} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-[#0F2942]">
                                            {alert.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-5 text-gray-600">
                                            {alert.message}
                                        </p>
                                        <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-gray-400">
                                            <span>
                                                {formatDate(alert.createdAt)}
                                            </span>
                                            <span>·</span>
                                            <span>
                                                {alert.appointmentIds?.length ?? 0}{" "}
                                                affected appointments
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    disabled={markingId === alert.id}
                                    onClick={() => onMarkRead(alert.id)}
                                    className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-orange-200 bg-white px-3 py-2 text-xs font-semibold text-orange-700 hover:bg-orange-50 disabled:opacity-50"
                                >
                                    <Check size={14} />
                                    {markingId === alert.id
                                        ? "Updating..."
                                        : "Mark as read"}
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}
        </section>
    );
}