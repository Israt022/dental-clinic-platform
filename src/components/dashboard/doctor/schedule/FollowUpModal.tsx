"use client";

import { useState } from "react";
import { CalendarPlus, Loader2, X } from "lucide-react";
import type { AppointmentRowData } from "@/components/dashboard/doctor/schedule/AppointmentRow";

interface FollowUpModalProps {
    appointment: AppointmentRowData | null;
    onClose: () => void;
    onSubmit: (payload: {
        sourceAppointmentId: string;
        appointmentDate: string;
        reason?: string;
    }) => Promise<void>;
}

export default function FollowUpModal({
    appointment,
    onClose,
    onSubmit,
}: FollowUpModalProps) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const defaultDate = tomorrow.toLocaleDateString("en-CA", {
        timeZone: "Asia/Dhaka",
    });

    const [date, setDate] = useState(defaultDate);
    const [time, setTime] = useState("10:30");
    const [reason, setReason] = useState("Follow-Up Visit");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    if (!appointment) return null;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!date || !time) {
            setError("Please select a date and time.");
            return;
        }

        const isoDate = new Date(`${date}T${time}:00+06:00`).toISOString();

        try {
            setSubmitting(true);
            await onSubmit({
                sourceAppointmentId: appointment.id,
                appointmentDate: isoDate,
                reason: reason.trim() || undefined,
            });
            onClose();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to book follow-up.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !submitting) onClose();
            }}
        >
            <div className="w-full max-w-md rounded-2xl border border-border-clinical bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical pb-4">
                    <div>
                        <h3 className="text-lg font-bold text-navy">
                            Book Follow-Up Visit
                        </h3>
                        <p className="text-xs text-navy-muted">
                            Patient: {appointment.patient.name || "Guest Patient"}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close follow-up modal"
                        className="rounded-lg p-1.5 text-navy-muted hover:bg-ice"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Follow-Up Date
                            </span>
                            <input
                                type="date"
                                value={date}
                                min={defaultDate}
                                disabled={submitting}
                                onChange={(e) => setDate(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Time (Asia/Dhaka)
                            </span>
                            <input
                                type="time"
                                value={time}
                                disabled={submitting}
                                onChange={(e) => setTime(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-navy">
                            Follow-Up Reason
                        </span>
                        <input
                            type="text"
                            value={reason}
                            disabled={submitting}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="e.g., Suture removal / Crown check"
                            className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={submitting}
                            className="h-11 rounded-xl border border-border-clinical px-4 text-sm font-medium text-navy hover:bg-ice"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-50"
                        >
                            {submitting ? (
                                <Loader2 className="size-4 animate-spin" />
                            ) : (
                                <CalendarPlus className="size-4" />
                            )}
                            <span>Confirm Follow-Up</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
