"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
    AlertCircle,
    CalendarCheck,
    CalendarDays,
    CheckCircle2,
    History,
    Plus,
    RefreshCw,
    Star,
    XCircle,
} from "lucide-react";

import AppointmentCard from "@/components/dashboard/patient/AppointmentCard";
import {
    CancelDrawer,
    CheckInQrModal,
    RescheduleDrawer,
    VisitSummaryModal,
} from "@/components/dashboard/patient/AppointmentDrawers";
import { WriteReviewModal } from "@/components/dashboard/patient/WriteReviewModal";
import {
    getMyPatientReviews,
    type PatientReviewRecord,
} from "@/services/patientReviews";
import {
    cancelPatientAppointment,
    getPatientAppointments,
    reschedulePatientAppointment,
    type PatientAppointment,
} from "@/services/patientAppointments";

type AppointmentTab = "upcoming" | "past" | "canceled";

export default function PatientAppointmentsPage() {
    const [upcomingAppointments, setUpcomingAppointments] = useState<
        PatientAppointment[]
    >([]);
    const [pastAppointments, setPastAppointments] = useState<
        PatientAppointment[]
    >([]);
    const [canceledAppointments, setCanceledAppointments] = useState<
        PatientAppointment[]
    >([]);

    const [stats, setStats] = useState({
        total: 0,
        upcoming: 0,
        completed: 0,
        canceled: 0,
    });

    const [activeTab, setActiveTab] = useState<AppointmentTab>("upcoming");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const [qrAppointment, setQrAppointment] =
        useState<PatientAppointment | null>(null);
    const [rescheduleAppointment, setRescheduleAppointment] =
        useState<PatientAppointment | null>(null);
    const [cancelAppointment, setCancelAppointment] =
        useState<PatientAppointment | null>(null);
    const [reviewAppointment, setReviewAppointment] =
        useState<PatientAppointment | null>(null);
    const [myReviews, setMyReviews] = useState<PatientReviewRecord[]>([]);

    const loadMyReviews = useCallback(async () => {
        try {
            const list = await getMyPatientReviews();
            setMyReviews(list);
        } catch {
            // Non-blocking
        }
    }, []);

    useEffect(() => {
        void loadMyReviews();
    }, [loadMyReviews]);
    const [summaryAppointment, setSummaryAppointment] =
        useState<PatientAppointment | null>(null);

    const loadAppointments = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const response = await getPatientAppointments();
            setUpcomingAppointments(response.data.upcomingAppointments);
            setPastAppointments(response.data.pastAppointments);
            setCanceledAppointments(response.data.canceledAppointments ?? []);
            setStats(response.data.stats);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load appointments."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadAppointments();
    }, [loadAppointments]);

    const handleRescheduleConfirm = async (id: string, newIsoDate: string) => {
        const res = await reschedulePatientAppointment(id, newIsoDate);
        setNotice(res.message || "Appointment rescheduled successfully.");
        await loadAppointments();
    };

    const handleCancelConfirm = async (id: string, reason?: string) => {
        const res = await cancelPatientAppointment(id, reason);
        setNotice(res.message || "Appointment cancelled successfully.");
        await loadAppointments();
    };

    const activeList =
        activeTab === "upcoming"
            ? upcomingAppointments
            : activeTab === "past"
              ? pastAppointments
              : canceledAppointments;

    return (
        <div className="space-y-6">
            {/* S1: Page Header & + Book New Visit CTA */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-navy">
                        My Appointments
                    </h1>
                    <p className="mt-1 text-sm text-navy-muted">
                        Manage upcoming visits, check-in QR codes, reschedules,
                        and past visit summaries.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={() => void loadAppointments()}
                        disabled={loading}
                        className="inline-flex h-11 items-center gap-2 rounded-xl border border-border-clinical bg-white px-4 text-sm font-semibold text-navy transition hover:bg-ice disabled:opacity-50"
                    >
                        <RefreshCw
                            className={`size-4 ${loading ? "animate-spin" : ""}`}
                        />
                        <span>Refresh</span>
                    </button>

                    <Link
                        href="/book"
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-hover"
                    >
                        <Plus className="size-4" />
                        <span>Book New Visit</span>
                    </Link>
                </div>
            </div>

            {/* Feedback Banners */}
            {error && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {notice && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 shrink-0" />
                        <p>{notice}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        className="font-semibold"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-navy-muted">
                            Upcoming Visits
                        </span>
                        <CalendarCheck className="size-5 text-teal" />
                    </div>
                    <p className="mt-3 text-3xl font-bold text-navy tabular-nums">
                        {loading ? "—" : stats.upcoming}
                    </p>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-navy-muted">
                            Completed Visits
                        </span>
                        <History className="size-5 text-emerald-700" />
                    </div>
                    <p className="mt-3 text-3xl font-bold text-navy tabular-nums">
                        {loading ? "—" : stats.completed}
                    </p>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-navy-muted">
                            Canceled
                        </span>
                        <XCircle className="size-5 text-rose-600" />
                    </div>
                    <p className="mt-3 text-3xl font-bold text-navy tabular-nums">
                        {loading ? "—" : stats.canceled}
                    </p>
                </div>
            </div>

            {/* S1: Upcoming / Past Visits / Canceled Tabs */}
            <div
                role="tablist"
                aria-label="Appointment categories"
                className="flex flex-wrap gap-2 border-b border-border-clinical pb-3"
            >
                {(
                    [
                        {
                            id: "upcoming",
                            label: "Upcoming",
                            count: upcomingAppointments.length,
                        },
                        {
                            id: "past",
                            label: "Past Visits",
                            count: pastAppointments.length,
                        },
                        {
                            id: "canceled",
                            label: "Canceled",
                            count: canceledAppointments.length,
                        },
                    ] as const
                ).map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveTab(tab.id)}
                            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition ${
                                active
                                    ? "bg-teal text-white"
                                    : "border border-border-clinical bg-white text-navy-muted hover:text-navy"
                            }`}
                        >
                            <span>{tab.label}</span>
                            <span
                                className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
                                    active
                                        ? "bg-white/20 text-white"
                                        : "bg-ice text-navy"
                                }`}
                            >
                                {tab.count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* S2: Appointment Cards List */}
            {loading ? (
                <div className="space-y-4">
                    {[1, 2].map((n) => (
                        <div
                            key={n}
                            className="h-40 animate-pulse rounded-2xl border border-border-clinical bg-white"
                        />
                    ))}
                </div>
            ) : activeList.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border-clinical bg-white px-6 py-14 text-center">
                    <CalendarDays className="mx-auto size-10 text-navy-muted/45" />
                    <h2 className="mt-4 text-base font-bold text-navy">
                        {activeTab === "upcoming"
                            ? "No upcoming appointments"
                            : activeTab === "past"
                              ? "No past visits yet"
                              : "No canceled appointments"}
                    </h2>
                    <p className="mt-1 text-sm text-navy-muted">
                        {activeTab === "upcoming"
                            ? "Book your next dental consultation to reserve a live chair slot."
                            : "Appointments in this category will appear here."}
                    </p>
                    {activeTab === "upcoming" && (
                        <Link
                            href="/book"
                            className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover"
                        >
                            <Plus className="size-4" />
                            <span>Book New Visit</span>
                        </Link>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {activeList.map((appointment) => {
                        const existingReview = myReviews.find(
                            (r) => r.appointmentId === appointment.id,
                        );
                        const canReview =
                            activeTab === "past" &&
                            appointment.status === "Completed";
                        return (
                            <div key={appointment.id} className="space-y-2">
                                <AppointmentCard
                                    appointment={appointment}
                                    variant={activeTab}
                                    onShowQr={(apt) => setQrAppointment(apt)}
                                    onReschedule={(apt) =>
                                        setRescheduleAppointment(apt)
                                    }
                                    onCancel={(apt) => setCancelAppointment(apt)}
                                    onViewSummary={(apt) =>
                                        setSummaryAppointment(apt)
                                    }
                                />
                                {canReview && (
                                    <div className="flex flex-wrap items-center justify-end gap-2 px-1">
                                        {existingReview ? (
                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-navy">
                                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                                Review Submitted ({existingReview.status})
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setReviewAppointment(
                                                        appointment,
                                                    )
                                                }
                                                className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-hover"
                                            >
                                                <Star className="h-3.5 w-3.5" />
                                                Write a Review
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Drawers & Modals */}
            <CheckInQrModal
                appointment={qrAppointment}
                onClose={() => setQrAppointment(null)}
            />

            <RescheduleDrawer
                key={rescheduleAppointment?.id ?? "reschedule-closed"}
                appointment={rescheduleAppointment}
                onClose={() => setRescheduleAppointment(null)}
                onConfirm={handleRescheduleConfirm}
            />

            <CancelDrawer
                key={cancelAppointment?.id ?? "cancel-closed"}
                appointment={cancelAppointment}
                onClose={() => setCancelAppointment(null)}
                onConfirm={handleCancelConfirm}
            />

            <VisitSummaryModal
                appointment={summaryAppointment}
                onClose={() => setSummaryAppointment(null)}
            />

            {reviewAppointment && (
                <WriteReviewModal
                    appointmentId={reviewAppointment.id}
                    serviceName={
                        reviewAppointment.appointmentServices?.[0]
                            ?.serviceName ??
                        reviewAppointment.reason ??
                        "Dental Visit"
                    }
                    dentistName={
                        reviewAppointment.dentist?.name ?? "Dentist"
                    }
                    onClose={() => setReviewAppointment(null)}
                    onSubmitted={loadMyReviews}
                />
            )}
        </div>
    );
}
