"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
    AlertCircle,
    CheckCircle2,
    Clock,
    Loader2,
    MessageSquareQuote,
    RefreshCw,
    Search,
    Star,
    Trash2,
    XCircle,
} from "lucide-react";
import {
    deleteAdminReview,
    getAdminReviews,
    moderateAdminReview,
    type PatientReviewRecord,
    type ReviewModerationStatus,
} from "@/services/patientReviews";

const STATUS_STYLE: Record<
    ReviewModerationStatus,
    { label: string; className: string; icon: React.ReactNode }
> = {
    Pending: {
        label: "Pending",
        className: "bg-amber-50 text-amber-800 border-amber-200",
        icon: <Clock className="h-3.5 w-3.5" />,
    },
    Approved: {
        label: "Approved",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
        icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    },
    Rejected: {
        label: "Rejected",
        className: "bg-rose-50 text-rose-700 border-rose-200",
        icon: <XCircle className="h-3.5 w-3.5" />,
    },
};

export default function AdminReviewsCmsPage() {
    const [reviews, setReviews] = useState<PatientReviewRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [busyId, setBusyId] = useState<string | null>(null);

    const loadReviews = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAdminReviews();
            setReviews(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to load reviews.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadReviews();
    }, [loadReviews]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return reviews.filter((r) => {
            const matchesStatus =
                statusFilter === "All" || r.status === statusFilter;
            const matchesSearch =
                !q ||
                `${r.patientName} ${r.serviceTag ?? ""} ${r.comment}`
                    .toLowerCase()
                    .includes(q);
            return matchesStatus && matchesSearch;
        });
    }, [reviews, statusFilter, search]);

    const handleModerate = async (
        id: string,
        status: "Approved" | "Rejected",
    ) => {
        setBusyId(id);
        try {
            const updated = await moderateAdminReview(id, status);
            setReviews((prev) =>
                prev.map((r) => (r.id === updated.id ? updated : r)),
            );
            toast.success(`Review ${status.toLowerCase()}.`);
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Moderation failed.",
            );
        } finally {
            setBusyId(null);
        }
    };

    const handleDelete = async (id: string) => {
        setBusyId(id);
        try {
            await deleteAdminReview(id);
            setReviews((prev) => prev.filter((r) => r.id !== id));
            toast.success("Review deleted.");
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Delete failed.");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <MessageSquareQuote className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Patient Reviews Moderation
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Approve verified patient reviews to display them on the public Homepage.
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => void loadReviews()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-canvas"
                >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                </button>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-clinical bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search patient, service, or review text..."
                        className="h-10 w-full rounded-xl border border-border-clinical bg-canvas pl-10 pr-4 text-sm text-navy outline-none focus:border-teal"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-10 rounded-xl border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            {error && (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {error}
                </div>
            )}

            {loading ? (
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="h-28 animate-pulse rounded-2xl border border-border-clinical bg-white"
                        />
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border-clinical bg-white p-10 text-center text-sm text-navy-muted">
                    No patient reviews match your filters.
                </div>
            ) : (
                <div className="space-y-4">
                    {filtered.map((review) => {
                        const badge = STATUS_STYLE[review.status];
                        const isBusy = busyId === review.id;
                        return (
                            <div
                                key={review.id}
                                className="rounded-2xl border border-border-clinical bg-white p-5 shadow-xs"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-bold text-navy">
                                                {review.patientName}
                                            </h3>
                                            {review.serviceTag && (
                                                <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                                                    {review.serviceTag}
                                                </span>
                                            )}
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                                            >
                                                {badge.icon}
                                                {badge.label}
                                            </span>
                                        </div>
                                        <div className="mt-1.5 flex items-center gap-1 text-amber-500">
                                            {Array.from({ length: 5 }).map(
                                                (_, idx) => (
                                                    <Star
                                                        key={idx}
                                                        className={`h-3.5 w-3.5 ${
                                                            idx < review.rating
                                                                ? "fill-amber-400 text-amber-400"
                                                                : "text-slate-200"
                                                        }`}
                                                    />
                                                ),
                                            )}
                                            <span className="ml-2 text-[11px] text-navy-muted">
                                                {new Date(
                                                    review.createdAt,
                                                ).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        {review.status !== "Approved" && (
                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() =>
                                                    void handleModerate(
                                                        review.id,
                                                        "Approved",
                                                    )
                                                }
                                                className="inline-flex items-center gap-1 rounded-lg bg-teal px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                                            >
                                                {isBusy && (
                                                    <Loader2 className="h-3 w-3 animate-spin" />
                                                )}
                                                Approve
                                            </button>
                                        )}
                                        {review.status !== "Rejected" && (
                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() =>
                                                    void handleModerate(
                                                        review.id,
                                                        "Rejected",
                                                    )
                                                }
                                                className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-60"
                                            >
                                                Reject
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() =>
                                                void handleDelete(review.id)
                                            }
                                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60"
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                                <p className="mt-3 text-sm leading-6 text-slate-700">
                                    {review.comment}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
