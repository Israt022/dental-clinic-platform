import {
    CalendarDays,
    Clock,
    FileText,
    MapPin,
    QrCode,
    UserRound,
} from "lucide-react";
import type { PatientAppointment } from "@/services/patientAppointments";

interface AppointmentCardProps {
    appointment: PatientAppointment;
    variant: "upcoming" | "past" | "canceled";
    onShowQr?: (appointment: PatientAppointment) => void;
    onReschedule?: (appointment: PatientAppointment) => void;
    onCancel?: (appointment: PatientAppointment) => void;
    onViewSummary?: (appointment: PatientAppointment) => void;
}

function getStatusClasses(status: string) {
    switch (status) {
        case "Confirmed":
        case "Completed":
            return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
        case "CheckedIn":
        case "InProgress":
            return "bg-sky-50 text-sky-700 ring-1 ring-sky-200";
        case "Cancelled":
            return "bg-rose-50 text-rose-700 ring-1 ring-rose-200";
        default:
            return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
    }
}

export default function AppointmentCard({
    appointment,
    variant,
    onShowQr,
    onReschedule,
    onCancel,
    onViewSummary,
}: AppointmentCardProps) {
    const shortId = `APT-${appointment.id.slice(0, 8).toUpperCase()}`;
    const procedureTitle =
        appointment.appointmentServices &&
        appointment.appointmentServices.length > 0
            ? appointment.appointmentServices
                  .map((s) => s.serviceName)
                  .join(", ")
            : appointment.reason || "Dental Consultation";

    const totalDuration =
        appointment.appointmentServices &&
        appointment.appointmentServices.length > 0
            ? appointment.appointmentServices.reduce(
                  (sum, s) => sum + s.durationMins,
                  0
              )
            : null;

    const dateLabel = new Date(
        appointment.appointmentDate
    ).toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "Asia/Dhaka",
    });

    const timeLabel = new Date(
        appointment.appointmentDate
    ).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    });

    const canModify =
        variant === "upcoming" &&
        ["Pending", "Confirmed"].includes(appointment.status);

    return (
        <article className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm transition hover:border-teal/40">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-navy-muted">
                            {shortId}
                        </span>
                        {appointment.paymentOption && (
                            <span className="rounded-full bg-ice px-2.5 py-0.5 text-[11px] font-medium text-navy-muted">
                                {appointment.paymentOption === "Deposit"
                                    ? `Deposit · ${appointment.paymentStatus ?? "Pending"}`
                                    : `Pay at Clinic · ${appointment.paymentStatus ?? "Pending"}`}
                            </span>
                        )}
                    </div>

                    <h3 className="mt-1.5 text-base font-bold text-navy sm:text-lg">
                        {procedureTitle}
                    </h3>
                </div>

                <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                        appointment.status
                    )}`}
                >
                    {appointment.status}
                </span>
            </div>

            <div className="mt-4 grid gap-3 border-t border-border-clinical/70 pt-4 text-sm text-navy-muted sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-2">
                    <CalendarDays className="size-4 shrink-0 text-teal" />
                    <span className="font-medium text-navy">{dateLabel}</span>
                </div>

                <div className="flex items-center gap-2">
                    <Clock className="size-4 shrink-0 text-teal" />
                    <span className="font-medium text-navy tabular-nums">
                        {timeLabel}
                        {totalDuration ? ` · ${totalDuration}m` : ""}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <UserRound className="size-4 shrink-0 text-teal" />
                    <div className="min-w-0">
                        <span className="block truncate font-medium text-navy">
                            {appointment.dentist.name}
                        </span>
                        {appointment.dentist.specialty && (
                            <span className="block text-xs text-navy-muted">
                                {appointment.dentist.specialty}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <MapPin className="size-4 shrink-0 text-teal" />
                    <span className="truncate">
                        {appointment.branch?.name ?? "Serene Dental Care"}
                        {appointment.chair
                            ? ` · ${appointment.chair.name}`
                            : ""}
                    </span>
                </div>
            </div>

            {/* Card Actions */}
            {(variant === "upcoming" || variant === "past") && (
                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-border-clinical/70 pt-4">
                    {variant === "upcoming" && onShowQr && (
                        <button
                            type="button"
                            onClick={() => onShowQr(appointment)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-mint px-3.5 text-xs font-semibold text-teal transition hover:bg-teal hover:text-white"
                        >
                            <QrCode className="size-4" />
                            <span>Check-In QR</span>
                        </button>
                    )}

                    {canModify && onReschedule && (
                        <button
                            type="button"
                            onClick={() => onReschedule(appointment)}
                            className="inline-flex h-10 items-center rounded-xl border border-border-clinical bg-white px-4 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                        >
                            Reschedule
                        </button>
                    )}

                    {canModify && onCancel && (
                        <button
                            type="button"
                            onClick={() => onCancel(appointment)}
                            className="inline-flex h-10 items-center rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                        >
                            Cancel
                        </button>
                    )}

                    {variant === "past" && onViewSummary && (
                        <button
                            type="button"
                            onClick={() => onViewSummary(appointment)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border-clinical bg-ice px-4 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                        >
                            <FileText className="size-4 text-teal" />
                            <span>View Visit Summary</span>
                        </button>
                    )}
                </div>
            )}
        </article>
    );
}
