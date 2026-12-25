
"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, X } from "lucide-react";

import type { DentistLeave } from "@/types/doctorAvailability";

interface LeaveFormModalProps {
    open: boolean;
    leave: DentistLeave | null;
    saving: boolean;
    onClose: () => void;
    onSave: (payload: {
        startAt: string;
        endAt: string;
        reason: string;
    }) => Promise<boolean>;
}

const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;

function toDhakaDateTimeInput(value: string) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return new Date(date.getTime() + DHAKA_OFFSET_MS)
        .toISOString()
        .slice(0, 16);
}

function dhakaInputToISO(value: string) {
    const [datePart, timePart] = value.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hour, minute] = timePart.split(":").map(Number);

    return new Date(
        Date.UTC(year, month - 1, day, hour, minute) - DHAKA_OFFSET_MS,
    ).toISOString();
}

export default function LeaveFormModal({
    open,
    leave,
    saving,
    onClose,
    onSave,
}: LeaveFormModalProps) {
    const [startAt, setStartAt] = useState("");
    const [endAt, setEndAt] = useState("");
    const [reason, setReason] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (!open) return;

        setStartAt(leave ? toDhakaDateTimeInput(leave.startAt) : "");
        setEndAt(leave ? toDhakaDateTimeInput(leave.endAt) : "");
        setReason(leave?.reason ?? "");
        setError("");
    }, [open, leave]);

    if (!open) return null;

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>,
    ) => {
        event.preventDefault();
        setError("");

        if (!startAt || !endAt) {
            setError("Please select both start and end date.");
            return;
        }

        const startISO = dhakaInputToISO(startAt);
        const endISO = dhakaInputToISO(endAt);

        const startTime = new Date(startISO).getTime();
        const endTime = new Date(endISO).getTime();

        if (endTime <= startTime) {
            setError("End date and time must be after start date and time.");
            return;
        }

        if (startTime <= Date.now()) {
            setError("Leave must start in the future.");
            return;
        }

        try {
            const saved = await onSave({
                startAt: startISO,
                endAt: endISO,
                reason: reason.trim(),
            });

            if (saved) {
                onClose();
            }
        } catch {
            setError("Failed to save leave. Please try again.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                            <CalendarPlus size={19} />
                        </div>
                        <div>
                            <h2 className="font-bold text-[#0F2942]">
                                {leave ? "Edit Leave" : "Add Leave / Conference"}
                            </h2>
                            <p className="text-xs text-gray-500">
                                Block a date and time from patient booking.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="flex size-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="space-y-4 p-5">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                Start date and time (Bangladesh)
                            </label>
                            <input
                                type="datetime-local"
                                required
                                value={startAt}
                                onChange={(event) => setStartAt(event.target.value)}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                End date and time (Bangladesh)
                            </label>
                            <input
                                type="datetime-local"
                                required
                                min={startAt || undefined}
                                value={endAt}
                                onChange={(event) => setEndAt(event.target.value)}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                Reason
                            </label>
                            <textarea
                                rows={3}
                                value={reason}
                                onChange={(event) => setReason(event.target.value)}
                                placeholder="e.g. Annual leave, Medical conference..."
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                            />
                        </div>

                        <div className="rounded-xl border border-amber-100 bg-amber-50 px-3 py-2.5">
                            <p className="text-xs leading-5 text-amber-800">
                                Leave applies to all your assigned branches.
                                Existing appointments during this period may
                                require rescheduling and will generate
                                reception alerts. Your recurring weekly
                                schedule will remain unchanged.
                            </p>
                        </div>

                        {error && (
                            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                                {error}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 border-t border-gray-100 px-5 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-60"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving
                                ? "Saving..."
                                : leave
                                    ? "Update Leave"
                                    : "Create Leave"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
