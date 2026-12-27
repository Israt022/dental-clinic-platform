
import Link from "next/link";
import {
    ArrowUpRight,
    CalendarDays,
    Clock3,
    UserRound,
} from "lucide-react";
import type { AdminOverviewAppointment } from "@/services/adminOverview";

interface TodayAppointmentsProps {
    appointments: AdminOverviewAppointment[];
    loading?: boolean;
}

const statusStyles: Record<string, string> = {
    Confirmed: "bg-emerald-50 text-emerald-700",
    CheckedIn: "bg-sky-50 text-sky-700",
    InProgress: "bg-blue-50 text-blue-700",
    Completed: "bg-teal-50 text-teal-700",
    Pending: "bg-amber-50 text-amber-700",
    FollowUp: "bg-violet-50 text-violet-700",
    Cancelled: "bg-rose-50 text-rose-700",
};

function formatStatus(status: string) {
    return status.replace(/([a-z])([A-Z])/g, "$1 $2");
}

function formatTime(value: string) {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    }).format(new Date(value));
}

function getInitials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("") || "GP";
}

export default function TodayAppointments({
    appointments,
    loading = false,
}: TodayAppointmentsProps) {
    return (
        <section className="min-w-0 overflow-hidden rounded-2xl border border-border-clinical bg-canvas">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-clinical p-5">
                <div>
                    <h2 className="font-bold text-navy">
                        Today&apos;s Appointments
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Today&apos;s scheduled patient visits
                    </p>
                </div>

                <Link
                    href="/admin/calendar"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-teal transition-colors hover:text-navy"
                >
                    View Calendar
                    <ArrowUpRight className="size-4" />
                </Link>
            </div>

            {loading ? (
                <div className="space-y-4 p-5">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex animate-pulse items-center gap-4"
                        >
                            <div className="size-10 rounded-full bg-ice" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-32 rounded bg-ice" />
                                <div className="h-3 w-24 rounded bg-ice" />
                            </div>
                            <div className="h-6 w-20 rounded-full bg-ice" />
                        </div>
                    ))}
                </div>
            ) : appointments.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-ice text-navy-muted">
                        <CalendarDays className="size-6" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-navy">
                        No appointments scheduled
                    </h3>
                    <p className="mt-1 max-w-xs text-xs text-navy-muted">
                        There are no appointments available for today.
                    </p>
                    <Link
                        href="/admin/calendar"
                        className="mt-4 text-sm font-semibold text-teal hover:text-navy"
                    >
                        Open calendar
                    </Link>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                        <thead>
                            <tr className="bg-ice/50 text-xs font-semibold text-navy-muted">
                                <th className="px-5 py-3">Patient</th>
                                <th className="px-5 py-3">Treatment</th>
                                <th className="px-5 py-3">Doctor</th>
                                <th className="px-5 py-3">Time</th>
                                <th className="px-5 py-3">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border-clinical">
                            {appointments.map((appointment) => (
                                <tr
                                    key={appointment.id}
                                    className="transition-colors hover:bg-ice/30"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ice text-xs font-bold text-navy">
                                                {getInitials(appointment.patient.name)}
                                            </span>
                                            <div>
                                                <p className="whitespace-nowrap text-sm font-semibold text-navy">
                                                    {appointment.patient.name}
                                                </p>
                                                {appointment.patient.phone && (
                                                    <p className="mt-0.5 text-xs text-navy-muted">
                                                        {appointment.patient.phone}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-navy-muted">
                                        {appointment.service?.name ?? "Service not specified"}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-navy-muted">
                                        {appointment.dentist.name}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4">
                                        <span className="inline-flex items-center gap-1.5 text-sm text-navy-muted">
                                            <Clock3 className="size-3.5" />
                                            {formatTime(appointment.appointmentDate)}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[appointment.status] ??
                                                "bg-slate-100 text-slate-700"
                                                }`}
                                        >
                                            {formatStatus(appointment.status)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="flex items-center justify-between border-t border-border-clinical px-5 py-3">
                <p className="text-xs text-navy-muted">
                    Showing {appointments.length} appointment
                    {appointments.length === 1 ? "" : "s"}
                </p>
                <Link
                    href="/admin/calendar"
                    className="text-xs font-semibold text-teal hover:text-navy"
                >
                    Manage schedule
                </Link>
            </div>
        </section>
    );
}
