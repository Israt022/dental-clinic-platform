"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
    AlertCircle,
    CalendarDays,
    Clock,
    FileText,
    Loader2,
    MapPin,
    Pill,
    QrCode,
    Receipt,
    Stethoscope,
    UserRound,
    X,
} from "lucide-react";
import {
    getBookingAvailability,
    type BookingAvailability,
} from "@/services/appointments";
import type { PatientAppointment } from "@/services/patientAppointments";

const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;

export function isWithinTwelveHours(isoDate: string): boolean {
    const ms = new Date(isoDate).getTime() - Date.now();
    return ms < TWELVE_HOURS_MS;
}

function formatDhakaDate(isoDate: string) {
    return new Date(isoDate).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "Asia/Dhaka",
    });
}

function formatDhakaTime(isoDate: string) {
    return new Date(isoDate).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    });
}

function getProceduresLabel(appointment: PatientAppointment): string {
    if (
        appointment.appointmentServices &&
        appointment.appointmentServices.length > 0
    ) {
        return appointment.appointmentServices
            .map((s) => s.serviceName)
            .join(", ");
    }
    return appointment.reason || "Dental Consultation";
}

// ============================================================================
// 1. CHECK-IN QR MODAL
// ============================================================================
export function CheckInQrModal({
    appointment,
    onClose,
}: {
    appointment: PatientAppointment | null;
    onClose: () => void;
}) {
    const [qrDataUrl, setQrDataUrl] = useState("");

    useEffect(() => {
        if (!appointment) return;
        let active = true;

        const payload = JSON.stringify({
            type: "SERENE_DENTAL_CHECKIN",
            appointmentId: appointment.id,
            ref: `APT-${appointment.id.slice(0, 8).toUpperCase()}`,
        });

        QRCode.toDataURL(payload, {
            width: 240,
            margin: 2,
            color: { dark: "#0F2942", light: "#FFFFFF" },
        })
            .then((url) => {
                if (active) setQrDataUrl(url);
            })
            .catch(() => {
                if (active) setQrDataUrl("");
            });

        return () => {
            active = false;
        };
    }, [appointment]);

    if (!appointment) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="w-full max-w-md rounded-2xl border border-border-clinical bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical pb-4">
                    <div className="flex items-center gap-2">
                        <QrCode className="size-5 text-teal" />
                        <h3 className="text-lg font-bold text-navy">
                            Front-Desk Check-In QR
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close QR modal"
                        className="rounded-lg p-1.5 text-navy-muted hover:bg-ice"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="mt-5 flex flex-col items-center text-center">
                    <div className="rounded-2xl border border-border-clinical bg-ice p-4">
                        {qrDataUrl ? (
                            <img
                                src={qrDataUrl}
                                alt={`Check-In QR for ${appointment.id}`}
                                className="h-52 w-52 rounded-lg bg-white p-2"
                            />
                        ) : (
                            <div className="flex h-52 w-52 items-center justify-center">
                                <Loader2 className="size-6 animate-spin text-teal" />
                            </div>
                        )}
                    </div>

                    <p className="mt-4 font-mono text-xs font-bold text-navy">
                        APT-{appointment.id.slice(0, 8).toUpperCase()}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                        {getProceduresLabel(appointment)}
                    </p>
                    <p className="mt-1 text-xs text-navy-muted tabular-nums">
                        {formatDhakaDate(appointment.appointmentDate)} ·{" "}
                        {formatDhakaTime(appointment.appointmentDate)}
                    </p>
                    {appointment.branch && (
                        <p className="mt-1 text-xs text-navy-muted">
                            {appointment.branch.name}
                            {appointment.chair
                                ? ` · ${appointment.chair.name}`
                                : ""}
                        </p>
                    )}
                    <p className="mt-4 rounded-lg bg-ice p-3 text-xs text-navy-muted">
                        Show this QR code at reception when you arrive to check
                        in for your appointment.
                    </p>
                </div>
            </div>
        </div>
    );
}

// ============================================================================
// 2. RESCHEDULE DRAWER
// ============================================================================
export function RescheduleDrawer({
    appointment,
    onClose,
    onConfirm,
}: {
    appointment: PatientAppointment | null;
    onClose: () => void;
    onConfirm: (id: string, newIsoDate: string) => Promise<void>;
}) {
    const todayDhaka = new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Dhaka",
    });

    const [selectedDate, setSelectedDate] = useState(todayDhaka);
    const [availability, setAvailability] =
        useState<BookingAvailability | null>(null);
    const [selectedSlot, setSelectedSlot] = useState("");
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const lockedByPolicy = appointment
        ? isWithinTwelveHours(appointment.appointmentDate)
        : false;

    useEffect(() => {
        if (!appointment || lockedByPolicy) return;
        const branchId = appointment.branch?.id;
        const serviceIds =
            appointment.appointmentServices?.map((s) => s.serviceId) ?? [];

        if (!branchId || serviceIds.length === 0) {
            setError(
                "This appointment does not have branch or service metadata for online rescheduling. Please contact reception."
            );
            return;
        }

        let active = true;
        setLoadingSlots(true);
        setError("");
        setSelectedSlot("");

        getBookingAvailability({
            branchId,
            dentistId: appointment.dentist.id,
            date: selectedDate,
            serviceIds,
        })
            .then((data) => {
                if (active) setAvailability(data);
            })
            .catch((err) => {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load available slots."
                    );
                }
            })
            .finally(() => {
                if (active) setLoadingSlots(false);
            });

        return () => {
            active = false;
        };
    }, [appointment, selectedDate, lockedByPolicy]);

    if (!appointment) return null;

    const handleSubmit = async () => {
        if (!selectedSlot) {
            setError("Please select a new time slot.");
            return;
        }
        try {
            setSubmitting(true);
            setError("");
            await onConfirm(appointment.id, selectedSlot);
            onClose();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to reschedule appointment."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex justify-end bg-navy/50 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !submitting) onClose();
            }}
        >
            <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <div>
                        <h3 className="text-lg font-bold text-navy">
                            Reschedule Appointment
                        </h3>
                        <p className="text-xs text-navy-muted">
                            {getProceduresLabel(appointment)} ·{" "}
                            {appointment.dentist.name}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close reschedule drawer"
                        className="rounded-lg p-1.5 text-navy-muted hover:bg-ice"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto p-6">
                    <div className="rounded-xl border border-border-clinical bg-ice p-4 text-xs">
                        <p className="font-semibold text-navy">
                            Current Scheduled Slot
                        </p>
                        <p className="mt-1 text-navy-muted tabular-nums">
                            {formatDhakaDate(appointment.appointmentDate)} ·{" "}
                            {formatDhakaTime(appointment.appointmentDate)}
                        </p>
                    </div>

                    {lockedByPolicy ? (
                        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
                            <AlertCircle className="mt-0.5 size-4 shrink-0" />
                            <p>
                                Online rescheduling is only available at least{" "}
                                <strong>12 hours</strong> before your scheduled
                                visit. Please contact clinic reception for
                                assistance.
                            </p>
                        </div>
                    ) : (
                        <>
                            <label className="block">
                                <span className="mb-1.5 block text-xs font-semibold text-navy">
                                    Select New Date
                                </span>
                                <input
                                    type="date"
                                    value={selectedDate}
                                    min={todayDhaka}
                                    onChange={(e) =>
                                        e.target.value &&
                                        setSelectedDate(e.target.value)
                                    }
                                    className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                                />
                            </label>

                            {loadingSlots ? (
                                <div className="flex items-center justify-center gap-2 py-8 text-sm text-navy-muted">
                                    <Loader2 className="size-4 animate-spin text-teal" />
                                    <span>Loading live slots...</span>
                                </div>
                            ) : availability ? (
                                <div className="space-y-4">
                                    {(
                                        [
                                            { key: "morning", label: "Morning" },
                                            {
                                                key: "afternoon",
                                                label: "Afternoon",
                                            },
                                            { key: "evening", label: "Evening" },
                                        ] as const
                                    ).map(({ key, label }) => {
                                        const slots =
                                            availability.groupedSlots[key] ??
                                            [];
                                        if (slots.length === 0) return null;

                                        return (
                                            <div key={key} className="space-y-2">
                                                <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                                                    {label}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {slots.map((slot) => {
                                                        const available =
                                                            slot.availableChairs
                                                                .length > 0;
                                                        const active =
                                                            selectedSlot ===
                                                            slot.startTime;

                                                        if (!available) {
                                                            return (
                                                                <span
                                                                    key={
                                                                        slot.startTime
                                                                    }
                                                                    className="inline-flex h-9 items-center rounded-lg border border-border-clinical bg-ice px-3 text-xs text-navy-muted/45 line-through tabular-nums"
                                                                >
                                                                    {formatDhakaTime(
                                                                        slot.startTime
                                                                    )}
                                                                </span>
                                                            );
                                                        }

                                                        return (
                                                            <button
                                                                key={
                                                                    slot.startTime
                                                                }
                                                                type="button"
                                                                onClick={() =>
                                                                    setSelectedSlot(
                                                                        slot.startTime
                                                                    )
                                                                }
                                                                className={`h-9 rounded-lg border px-3 text-xs font-semibold tabular-nums transition ${
                                                                    active
                                                                        ? "border-teal bg-teal text-white"
                                                                        : "border-teal/35 bg-mint text-teal hover:bg-teal hover:text-white"
                                                                }`}
                                                            >
                                                                {formatDhakaTime(
                                                                    slot.startTime
                                                                )}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {availability.slots.every(
                                        (s) => s.availableChairs.length === 0
                                    ) && (
                                        <p className="rounded-xl bg-ice p-4 text-xs text-navy-muted">
                                            No open slots on this date. Try
                                            another day.
                                        </p>
                                    )}
                                </div>
                            ) : null}
                        </>
                    )}

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}
                </div>

                <div className="flex justify-end gap-3 border-t border-border-clinical px-6 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="h-11 rounded-xl border border-border-clinical px-4 text-sm font-medium text-navy hover:bg-ice"
                    >
                        Close
                    </button>
                    {!lockedByPolicy && (
                        <button
                            type="button"
                            disabled={submitting || !selectedSlot}
                            onClick={handleSubmit}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-50"
                        >
                            {submitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            <span>Confirm Reschedule</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

// ============================================================================
// 3. CANCEL DRAWER
// ============================================================================
export function CancelDrawer({
    appointment,
    onClose,
    onConfirm,
}: {
    appointment: PatientAppointment | null;
    onClose: () => void;
    onConfirm: (id: string, reason?: string) => Promise<void>;
}) {
    const [reason, setReason] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    if (!appointment) return null;

    const lockedByPolicy = isWithinTwelveHours(appointment.appointmentDate);

    const handleCancel = async () => {
        try {
            setSubmitting(true);
            setError("");
            await onConfirm(appointment.id, reason.trim() || undefined);
            onClose();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to cancel appointment."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex justify-end bg-navy/50 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !submitting) onClose();
            }}
        >
            <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <div>
                        <h3 className="text-lg font-bold text-navy">
                            Cancel Appointment
                        </h3>
                        <p className="text-xs text-navy-muted">
                            {getProceduresLabel(appointment)}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close cancel drawer"
                        className="rounded-lg p-1.5 text-navy-muted hover:bg-ice"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="flex-1 space-y-5 p-6">
                    <div className="rounded-xl border border-border-clinical bg-ice p-4 text-xs">
                        <p className="font-semibold text-navy">
                            {appointment.dentist.name}
                        </p>
                        <p className="mt-1 text-navy-muted tabular-nums">
                            {formatDhakaDate(appointment.appointmentDate)} ·{" "}
                            {formatDhakaTime(appointment.appointmentDate)}
                        </p>
                    </div>

                    {lockedByPolicy ? (
                        <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700">
                            <AlertCircle className="mt-0.5 size-4 shrink-0" />
                            <p>
                                Cancellations within <strong>12 hours</strong>{" "}
                                of your appointment time require reception desk
                                assistance.
                            </p>
                        </div>
                    ) : (
                        <>
                            <p className="text-xs leading-relaxed text-navy-muted">
                                Free online cancellation is available up to 12
                                hours before your visit. Cancelling releases your
                                reserved chair slot.
                            </p>
                            <label className="block">
                                <span className="mb-1.5 block text-xs font-semibold text-navy">
                                    Reason for Cancellation (Optional)
                                </span>
                                <textarea
                                    rows={3}
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    placeholder="e.g., Schedule conflict..."
                                    className="w-full rounded-xl border border-border-clinical p-3 text-sm text-navy outline-none focus:border-teal"
                                />
                            </label>
                        </>
                    )}

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}
                </div>

                <div className="flex justify-end gap-3 border-t border-border-clinical px-6 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="h-11 rounded-xl border border-border-clinical px-4 text-sm font-medium text-navy hover:bg-ice"
                    >
                        Keep Appointment
                    </button>
                    {!lockedByPolicy && (
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={handleCancel}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                        >
                            {submitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            <span>Confirm Cancellation</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

// ============================================================================
// 4. VISIT SUMMARY MODAL (S3)
// ============================================================================
export function VisitSummaryModal({
    appointment,
    onClose,
}: {
    appointment: PatientAppointment | null;
    onClose: () => void;
}) {
    if (!appointment) return null;

    const recordsCount = appointment.clinicalRecords?.length ?? 0;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border-clinical bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical pb-4">
                    <div>
                        <span className="text-xs font-semibold text-teal">
                            Visit Summary
                        </span>
                        <h3 className="text-lg font-bold text-navy">
                            {getProceduresLabel(appointment)}
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close visit summary"
                        className="rounded-lg p-1.5 text-navy-muted hover:bg-ice"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="mt-5 space-y-4 text-sm">
                    <div className="grid grid-cols-1 gap-3 rounded-xl border border-border-clinical bg-ice p-4 sm:grid-cols-2">
                        <div className="flex items-start gap-2">
                            <CalendarDays className="mt-0.5 size-4 text-teal" />
                            <div>
                                <p className="text-xs text-navy-muted">Date</p>
                                <p className="font-semibold text-navy">
                                    {formatDhakaDate(
                                        appointment.appointmentDate
                                    )}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <Clock className="mt-0.5 size-4 text-teal" />
                            <div>
                                <p className="text-xs text-navy-muted">Time</p>
                                <p className="font-semibold text-navy tabular-nums">
                                    {formatDhakaTime(
                                        appointment.appointmentDate
                                    )}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <UserRound className="mt-0.5 size-4 text-teal" />
                            <div>
                                <p className="text-xs text-navy-muted">
                                    Specialist
                                </p>
                                <p className="font-semibold text-navy">
                                    {appointment.dentist.name}
                                </p>
                                {appointment.dentist.specialty && (
                                    <p className="text-xs text-navy-muted">
                                        {appointment.dentist.specialty}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <MapPin className="mt-0.5 size-4 text-teal" />
                            <div>
                                <p className="text-xs text-navy-muted">
                                    Branch
                                </p>
                                <p className="font-semibold text-navy">
                                    {appointment.branch?.name ??
                                        "Serene Dental Care"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {appointment.reason && (
                        <div className="rounded-xl border border-border-clinical p-4">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                                <Stethoscope className="size-3.5 text-teal" />
                                Visit Reason / Chief Complaint
                            </p>
                            <p className="mt-1 text-sm text-navy">
                                {appointment.reason}
                            </p>
                        </div>
                    )}

                    {/* Direct Links to Clinical Note, Prescription & Invoice (PDF P17 S3) */}
                    <div className="space-y-2 pt-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                            Related Clinical Records
                        </p>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            <Link
                                href="/patient/records"
                                className="flex items-center gap-2 rounded-xl border border-border-clinical bg-ice px-3.5 py-3 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                            >
                                <FileText className="size-4 text-teal" />
                                <span>
                                    Clinical Note
                                    {recordsCount > 0
                                        ? ` (${recordsCount})`
                                        : ""}
                                </span>
                            </Link>
                            <Link
                                href="/patient/prescriptions"
                                className="flex items-center gap-2 rounded-xl border border-border-clinical bg-ice px-3.5 py-3 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                            >
                                <Pill className="size-4 text-teal" />
                                <span>Prescriptions</span>
                            </Link>
                            <Link
                                href="/patient/billing"
                                className="flex items-center gap-2 rounded-xl border border-border-clinical bg-ice px-3.5 py-3 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                            >
                                <Receipt className="size-4 text-teal" />
                                <span>Invoice &amp; Pay</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
