"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
    AlertCircle,
    CheckCircle2,
    ClipboardCheck,
    Clock,
    Loader2,
    RefreshCw,
    Search,
    ShieldCheck,
    X,
    XCircle,
} from "lucide-react";
import {
    getAdminCmsCases,
    moderateAdminCmsCase,
    type AdminCmsCaseRecord,
    type ModerationStatus,
} from "@/services/cmsCases";

const STATUS_BADGE: Record<
    ModerationStatus,
    { label: string; className: string; icon: React.ReactNode }
> = {
    Pending: {
        label: "Pending Review",
        className: "bg-amber-50 text-amber-800 border-amber-200",
        icon: <Clock className="h-3.5 w-3.5" />,
    },
    Approved: {
        label: "Approved & Public",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
        icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    },
    Rejected: {
        label: "Rejected",
        className: "bg-rose-50 text-rose-700 border-rose-200",
        icon: <XCircle className="h-3.5 w-3.5" />,
    },
};

export default function AdminCasesModerationPage() {
    const [cases, setCases] = useState<AdminCmsCaseRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const [reviewingCase, setReviewingCase] =
        useState<AdminCmsCaseRecord | null>(null);
    const [feedback, setFeedback] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const loadCases = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAdminCmsCases();
            setCases(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load cases for moderation.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadCases();
    }, [loadCases]);

    const categoryOptions = useMemo(
        () =>
            Array.from(
                new Set(
                    cases
                        .map((c) => c.service?.category)
                        .filter((val): val is string => Boolean(val)),
                ),
            ).sort((a, b) => a.localeCompare(b)),
        [cases],
    );

    const filteredCases = useMemo(() => {
        const q = search.trim().toLowerCase();
        return cases.filter((item) => {
            const matchesSearch =
                !q ||
                `${item.title} ${item.consentRefId} ${item.diagnosis ?? ""} ${item.dentist.name}`
                    .toLowerCase()
                    .includes(q);
            const matchesStatus =
                statusFilter === "All" || item.status === statusFilter;
            const matchesCategory =
                categoryFilter === "All" ||
                item.service?.category === categoryFilter;
            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [cases, search, statusFilter, categoryFilter]);

    const stats = useMemo(
        () => ({
            total: cases.length,
            pending: cases.filter((c) => c.status === "Pending").length,
            approved: cases.filter((c) => c.status === "Approved").length,
            rejected: cases.filter((c) => c.status === "Rejected").length,
        }),
        [cases],
    );

    const handleModerate = async (decision: "Approved" | "Rejected") => {
        if (!reviewingCase) return;
        if (decision === "Rejected" && !feedback.trim()) {
            toast.error("Please provide rejection feedback for the dentist.");
            return;
        }
        setSubmitting(true);
        try {
            const updated = await moderateAdminCmsCase(reviewingCase.id, {
                status: decision,
                moderationFeedback: feedback.trim() || undefined,
            });
            setCases((prev) =>
                prev.map((c) => (c.id === updated.id ? updated : c)),
            );
            toast.success(
                decision === "Approved"
                    ? "Case approved for public gallery."
                    : "Case rejected with feedback.",
            );
            setReviewingCase(null);
            setFeedback("");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to moderate case.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <ClipboardCheck className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Before/After Case Moderation
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Review dentist-submitted clinical cases, verify patient consent, and approve for public gallery.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => void loadCases()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-canvas"
                >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                </button>
            </div>

            {/* KPI Stats */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                    { label: "Total Submissions", value: stats.total },
                    { label: "Pending Review", value: stats.pending },
                    { label: "Approved", value: stats.approved },
                    { label: "Rejected", value: stats.rejected },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-border-clinical bg-white p-4 shadow-xs"
                    >
                        <p className="text-xs font-medium text-navy-muted">
                            {stat.label}
                        </p>
                        <p className="mt-1.5 text-2xl font-bold text-navy tabular-nums">
                            {loading ? "—" : stat.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 rounded-2xl border border-border-clinical bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by title, consent ID, diagnosis, or dentist..."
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
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="h-10 rounded-xl border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                    <option value="All">All Categories</option>
                    {categoryOptions.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            {error && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    <span className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        {error}
                    </span>
                    <button
                        type="button"
                        onClick={() => void loadCases()}
                        className="rounded-lg border border-rose-200 bg-white px-3 py-1 font-semibold hover:bg-rose-100"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Case Grid */}
            {loading ? (
                <div className="grid gap-4 md:grid-cols-2">
                    {[1, 2].map((i) => (
                        <div
                            key={i}
                            className="h-64 animate-pulse rounded-2xl border border-border-clinical bg-white"
                        />
                    ))}
                </div>
            ) : filteredCases.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border-clinical bg-white p-10 text-center text-sm text-navy-muted">
                    No submitted before/after cases match your filters.
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2">
                    {filteredCases.map((item) => {
                        const badge = STATUS_BADGE[item.status];
                        return (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between rounded-2xl border border-border-clinical bg-white p-5 shadow-xs"
                            >
                                <div>
                                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                                        >
                                            {badge.icon}
                                            {badge.label}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[11px] text-navy-muted">
                                            <ShieldCheck className="h-3.5 w-3.5 text-teal" />
                                            {item.consentRefId}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-clinical bg-slate-900">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={item.beforeImageUrl}
                                                alt={`${item.title} Before`}
                                                className="h-full w-full object-cover"
                                            />
                                            <span className="absolute bottom-1.5 left-1.5 rounded bg-slate-900/75 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                                Before
                                            </span>
                                        </div>
                                        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-clinical bg-slate-900">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={item.afterImageUrl}
                                                alt={`${item.title} After`}
                                                className="h-full w-full object-cover"
                                            />
                                            <span className="absolute bottom-1.5 left-1.5 rounded bg-teal/90 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                                After
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="mt-3 text-sm font-bold text-navy">
                                        {item.title}
                                    </h3>
                                    <p className="mt-0.5 text-xs text-navy-muted">
                                        {item.dentist.name}
                                        {item.service
                                            ? ` • ${item.service.name} (${item.service.category})`
                                            : ""}
                                    </p>
                                    {item.diagnosis && (
                                        <p className="mt-1.5 text-xs text-slate-600">
                                            {item.diagnosis}
                                        </p>
                                    )}
                                    {item.moderationFeedback && (
                                        <p className="mt-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
                                            Feedback: {item.moderationFeedback}
                                        </p>
                                    )}
                                </div>

                                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                                    <span className="text-[11px] text-navy-muted">
                                        Submitted{" "}
                                        {new Date(
                                            item.createdAt,
                                        ).toLocaleDateString()}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setReviewingCase(item);
                                            setFeedback(
                                                item.moderationFeedback ?? "",
                                            );
                                        }}
                                        className="rounded-xl bg-navy px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy/90"
                                    >
                                        Review Case
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Review Modal */}
            {reviewingCase && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                            <div>
                                <h2 className="text-base font-bold text-navy">
                                    Review Case: {reviewingCase.title}
                                </h2>
                                <p className="text-xs text-navy-muted">
                                    {reviewingCase.dentist.name} • Consent Ref:{" "}
                                    {reviewingCase.consentRefId} (
                                    {reviewingCase.consentVerified
                                        ? "Verified"
                                        : "Not Verified"}
                                    )
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setReviewingCase(null)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={reviewingCase.beforeImageUrl}
                                    alt="Before"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={reviewingCase.afterImageUrl}
                                    alt="After"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="mb-1 block text-xs font-semibold text-navy">
                                Moderation Feedback (required when rejecting)
                            </label>
                            <textarea
                                rows={3}
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                placeholder="Add clinical alignment or consent feedback..."
                                className="w-full rounded-xl border border-border-clinical bg-canvas p-3 text-xs text-navy outline-none focus:border-teal"
                            />
                        </div>

                        <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
                            <button
                                type="button"
                                onClick={() => setReviewingCase(null)}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                disabled={submitting}
                                onClick={() => void handleModerate("Rejected")}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
                            >
                                {submitting && (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                )}
                                Reject Case
                            </button>
                            <button
                                type="button"
                                disabled={
                                    submitting || !reviewingCase.consentVerified
                                }
                                onClick={() => void handleModerate("Approved")}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                            >
                                {submitting && (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                )}
                                Approve &amp; Publish
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
