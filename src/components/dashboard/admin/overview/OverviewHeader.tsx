
"use client";

import { CalendarDays, RefreshCw } from "lucide-react";

interface OverviewHeaderProps {
    onRefresh: () => void;
    refreshing: boolean;
    generatedAt?: string;
}

export default function OverviewHeader({
    onRefresh,
    refreshing,
    generatedAt,
}: OverviewHeaderProps) {
    const now = generatedAt ? new Date(generatedAt) : new Date();

    const dateLabel = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "Asia/Dhaka",
    }).format(now);

    return (
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <p className="text-sm font-semibold text-teal">
                    Welcome back!
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                    Admin Overview
                </h1>
                <p className="mt-1 text-sm text-navy-muted">
                    Here&apos;s what&apos;s happening at your clinic today.
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm text-navy-muted">
                    <CalendarDays className="size-4 text-teal" />
                    <span>{dateLabel}</span>
                </div>

                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={refreshing}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm font-semibold text-navy transition-colors hover:border-teal/40 hover:bg-ice disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <RefreshCw
                        className={`size-4 ${refreshing ? "animate-spin" : ""}`}
                    />
                    Refresh
                </button>
            </div>
        </section>
    );
}
