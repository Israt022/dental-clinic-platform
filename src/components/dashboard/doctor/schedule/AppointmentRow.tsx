"use client";

import {
    ArrowRight,
    CalendarPlus,
    CheckCircle2,
    Clock,
    UserRound,
} from "lucide-react";

export type AppointmentStatus =
    | "Pending"
    | "Confirmed"
    | "CheckedIn"
    | "InProgress"
    | "Completed"
    | "Cancelled";

export interface AppointmentRowData {
    id: string;
    appointmentDate: string;
    status: AppointmentStatus;
    patient: {
        id: string | null;
        name: string | null;
        phone: string | null;
        isGuest: boolean;
    };
    procedure: string;
}

interface AppointmentRowProps {
    appointment: AppointmentRowData;
    busyId?: string | null;
    onStartConsultation: (appointment: AppointmentRowData) => void;
    onMarkCompleted?: (appointment: AppointmentRowData) => void;
    onBookFollowUp?: (appointment: AppointmentRowData) => void;
}

const statusStyles: Record<AppointmentStatus, string> = {
    Pending: "bg-amber-50 text-amber-700",
    Confirmed: "bg-blue-50 text-blue-700",
    CheckedIn: "bg-teal-50 text-teal-700",
    InProgress: "bg-violet-50 text-violet-700",
    Completed: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700",
};

const statusLabels: Record<AppointmentStatus, string> = {
    Pending: "Pending",
    Confirmed: "Confirmed",
    CheckedIn: "Checked In",
    InProgress: "In Progress",
    Completed: "Completed",
    Cancelled: "Cancelled",
};

export default function AppointmentRow({
    appointment,
    busyId,
    onStartConsultation,
    onMarkCompleted,
    onBookFollowUp,
}: AppointmentRowProps) {
    const patientName = appointment.patient.name || "Guest Patient";
    const isBusy = busyId === appointment.id;

    const time = new Date(appointment.appointmentDate).toLocaleTimeString(
        "en-US",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "Asia/Dhaka",
        },
    );

    const canStart =
        appointment.status === "CheckedIn" ||
        appointment.status === "Confirmed" ||
        appointment.status === "Pending";

    const canOpenChart = Boolean(appointment.patient.id);

    const canComplete =
        appointment.status === "InProgress" ||
        appointment.status === "CheckedIn" ||
        appointment.status === "Confirmed";

    return (
        <div className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 transition hover:border-teal-200 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <UserRound size={21} />
                </div>

                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-semibold text-[#0F2942]">
                            {patientName}
                        </h3>

                        {appointment.patient.isGuest && (
                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                                Guest
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                        {appointment.procedure}
                    </p>

                    <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                        <Clock size={13} />
                        {time}
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[appointment.status]}`}
                >
                    {statusLabels[appointment.status]}
                </span>
                {canOpenChart && (
                    <button
                        type="button"
                        onClick={() =>
                            window.location.assign(
                                `/doctor/patients/${appointment.patient.id}`,
                            )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-100"
                    >
                        Open Patient Chart
                        <ArrowRight size={14} />
                    </button>
                )}
                {canStart && (
                    <button
                        type="button"
                        onClick={() => onStartConsultation(appointment)}
                        disabled={isBusy}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#173d5e] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Start Consultation
                        <ArrowRight size={14} />
                    </button>
                )}

                {canComplete && onMarkCompleted && (
                    <button
                        type="button"
                        onClick={() => onMarkCompleted(appointment)}
                        disabled={isBusy}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                    >
                        <CheckCircle2 size={14} />
                        Mark Completed
                    </button>
                )}

                {appointment.status !== "Cancelled" && onBookFollowUp && (
                    <button
                        type="button"
                        onClick={() => onBookFollowUp(appointment)}
                        disabled={isBusy}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal disabled:opacity-50"
                    >
                        <CalendarPlus size={14} />
                        Follow-Up
                    </button>
                )}
            </div>
        </div>
    );
}