
"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

import {
    getAdminOverview,
    type AdminOverviewResponse,
} from "@/services/adminOverview";

import OverviewHeader from "@/components/dashboard/admin/overview/OverviewHeader";
import OverviewStats from "@/components/dashboard/admin/overview/OverviewStats";
import TodayAppointments from "@/components/dashboard/admin/overview/TodayAppointments";
import OverviewQuickActions from "@/components/dashboard/admin/overview/OverviewQuickActions";
import ClinicActivity from "@/components/dashboard/admin/overview/ClinicActivity";
import OverviewSkeleton from "@/components/dashboard/admin/overview/OverviewSkeleton";

export default function AdminOverviewPage() {
    const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadOverview = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        setError(null);

        try {
            const response = await getAdminOverview();
            setOverview(response);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load the admin overview.",
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        void loadOverview();
    }, [loadOverview]);

    if (loading && !overview) {
        return (
            <div className="space-y-6">
                <OverviewSkeleton />
            </div>
        );
    }

    if (!overview && error) {
        return (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border-clinical bg-canvas px-5 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                    <AlertCircle className="size-7" />
                </div>

                <h2 className="mt-4 text-lg font-bold text-navy">
                    Unable to load overview
                </h2>

                <p className="mt-2 max-w-md text-sm text-navy-muted">
                    {error}
                </p>

                <button
                    type="button"
                    onClick={() => void loadOverview()}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
                >
                    <RefreshCw className="size-4" />
                    Try again
                </button>
            </div>
        );
    }

    if (!overview) return null;

    return (
        <div className="space-y-6">
            <OverviewHeader
                generatedAt={overview.generatedAt}
                onRefresh={() => void loadOverview(true)}
                refreshing={refreshing}
            />

            {error && (
                <div
                    role="alert"
                    className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                    <div className="flex items-start gap-2 text-sm text-rose-700">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        <span>{error} Showing the last successfully loaded data.</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => void loadOverview(true)}
                        disabled={refreshing}
                        className="shrink-0 text-left text-sm font-semibold text-rose-700 hover:text-rose-900 disabled:opacity-60"
                    >
                        Retry
                    </button>
                </div>
            )}

            <OverviewStats
                stats={overview.stats}
                currency={overview.currency}
            />

            <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                <div className="min-w-0 space-y-6">
                    <TodayAppointments
                        appointments={overview.todayAppointments}
                    />
                </div>

                <aside className="space-y-6">
                    <OverviewQuickActions />

                    <ClinicActivity
                        activities={overview.recentActivities}
                    />
                </aside>
            </section>

            <p className="text-right text-[11px] text-navy-muted">
                Dashboard data · {overview.timezone}
            </p>
        </div>
    );
}
