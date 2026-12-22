
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Clock3,
    Users,
    UserRound,
    CheckCircle2,
    CircleAlert,
    Stethoscope,
    ArrowUpRight,
    CalendarPlus,
} from "lucide-react";

type AppointmentStatus =
    | "Confirmed"
    | "Checked In"
    | "In Progress"
    | "Completed"
    | "Pending";

type Appointment = {
    id: string;
    patientId?: string;
    patientName: string;
    initials: string;
    time: string;
    endTime: string;
    procedure: string;
    status: AppointmentStatus;
    color: string;
    isGuest?: boolean;
};

const appointments: Appointment[] = [
    {
        id: "APT-101",
        patientId: "patient-101",
        patientName: "Sarah Ahmed",
        initials: "SA",
        time: "09:00 AM",
        endTime: "09:30 AM",
        procedure: "Dental Cleaning",
        status: "Completed",
        color: "bg-sky-500",
    },
    {
        id: "APT-102",
        patientId: "patient-102",
        patientName: "Rahim Uddin",
        initials: "RU",
        time: "09:45 AM",
        endTime: "10:30 AM",
        procedure: "Root Canal Treatment",
        status: "In Progress",
        color: "bg-violet-500",
    },
    {
        id: "APT-103",
        patientId: "patient-103",
        patientName: "Nusrat Jahan",
        initials: "NJ",
        time: "10:45 AM",
        endTime: "11:15 AM",
        procedure: "Tooth Filling",
        status: "Checked In",
        color: "bg-teal-500",
    },
    {
        id: "APT-104",
        patientId: "patient-104",
        patientName: "Tanvir Hasan",
        initials: "TH",
        time: "11:30 AM",
        endTime: "12:00 PM",
        procedure: "Dental Consultation",
        status: "Confirmed",
        color: "bg-amber-500",
    },
    {
        id: "APT-105",
        patientName: "Guest Patient",
        initials: "GP",
        time: "12:30 PM",
        endTime: "01:00 PM",
        procedure: "Tooth Extraction",
        status: "Pending",
        color: "bg-rose-500",
        isGuest: true,
    },
    {
        id: "APT-106",
        patientId: "patient-106",
        patientName: "Ayesha Rahman",
        initials: "AR",
        time: "02:00 PM",
        endTime: "02:45 PM",
        procedure: "Orthodontic Checkup",
        status: "Confirmed",
        color: "bg-indigo-500",
    },
];

const statusStyles: Record<AppointmentStatus, string> = {
    Confirmed: "bg-blue-50 text-blue-700",
    "Checked In": "bg-teal-50 text-teal-700",
    "In Progress": "bg-violet-50 text-violet-700",
    Completed: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
};

function formatDate(date: Date) {
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function getDateKey(date: Date) {
    return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function DoctorSchedulePage() {
    const router = useRouter();

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [view, setView] = useState<"day" | "week">("day");

    const todayAppointments = appointments;

    const waitingCount = todayAppointments.filter(
        (appointment) => appointment.status === "Checked In"
    ).length;

    const completedCount = todayAppointments.filter(
        (appointment) => appointment.status === "Completed"
    ).length;

    const handleDateChange = (direction: number) => {
        setSelectedDate((current) => {
            const next = new Date(current);
            next.setDate(
                current.getDate() + (view === "day" ? direction : direction * 7)
            );
            return next;
        });
    };

    const weekDates = useMemo(() => {
        const start = new Date(selectedDate);
        start.setDate(start.getDate() - start.getDay());

        return Array.from({ length: 7 }, (_, index) => {
            const date = new Date(start);
            date.setDate(start.getDate() + index);
            return date;
        });
    }, [selectedDate]);

    const isToday =
        getDateKey(selectedDate) === getDateKey(new Date());

    return (
        <div className="space-y-6 pb-8">
            {/* Page Heading */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-1 flex items-center gap-2 text-sm font-medium text-teal-700">
                        <Stethoscope size={16} />
                        Doctor Workspace
                    </div>

                    <h1 className="text-2xl font-bold text-navy">
                        Daily Chair Schedule
                    </h1>

                    <p className="mt-1 text-sm text-navy-muted">
                        Manage your appointments and daily patient queue.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        Schedule Preview
                    </span>
                </div>
            </div>

            {/* Top Status Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-navy-muted">
                            Today's Appointments
                        </p>
                        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                            <CalendarDays size={20} />
                        </div>
                    </div>

                    <div className="mt-4 flex items-end justify-between">
                        <h2 className="text-3xl font-bold text-navy">
                            {todayAppointments.length}
                        </h2>
                        <span className="text-xs text-navy-muted">
                            Scheduled visits
                        </span>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-navy-muted">
                            Waiting Patients
                        </p>
                        <div className="rounded-xl bg-teal-50 p-2.5 text-teal-600">
                            <Users size={20} />
                        </div>
                    </div>

                    <div className="mt-4 flex items-end justify-between">
                        <h2 className="text-3xl font-bold text-navy">
                            {waitingCount}
                        </h2>
                        <span className="text-xs font-medium text-teal-700">
                            Checked in
                        </span>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-navy-muted">
                            Next Patient
                        </p>
                        <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                            <Clock3 size={20} />
                        </div>
                    </div>

                    <div className="mt-4">
                        <h2 className="text-2xl font-bold text-navy">
                            10:45 AM
                        </h2>
                        <p className="mt-1 text-xs text-navy-muted">
                            Nusrat Jahan
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-navy-muted">
                            Completed Visits
                        </p>
                        <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                            <CheckCircle2 size={20} />
                        </div>
                    </div>

                    <div className="mt-4 flex items-end justify-between">
                        <h2 className="text-3xl font-bold text-navy">
                            {completedCount}
                        </h2>
                        <span className="text-xs text-navy-muted">
                            Today's visits
                        </span>
                    </div>
                </div>
            </div>

            {/* Schedule Section */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {/* Schedule Header */}
                <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-navy">
                            Appointment Agenda
                        </h2>
                        <p className="mt-1 text-sm text-navy-muted">
                            View and manage your scheduled patient visits.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center rounded-xl border border-slate-200 p-1">
                            <button
                                type="button"
                                onClick={() => setView("day")}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${view === "day"
                                        ? "bg-navy text-white"
                                        : "text-navy-muted hover:bg-slate-50"
                                    }`}
                            >
                                Day
                            </button>

                            <button
                                type="button"
                                onClick={() => setView("week")}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${view === "week"
                                        ? "bg-navy text-white"
                                        : "text-navy-muted hover:bg-slate-50"
                                    }`}
                            >
                                Week
                            </button>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => handleDateChange(-1)}
                                aria-label="Previous date"
                                className="rounded-lg border border-slate-200 p-2.5 text-navy-muted hover:bg-slate-50"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            <button
                                type="button"
                                onClick={() => setSelectedDate(new Date())}
                                className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-navy hover:bg-slate-50"
                            >
                                Today
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDateChange(1)}
                                aria-label="Next date"
                                className="rounded-lg border border-slate-200 p-2.5 text-navy-muted hover:bg-slate-50"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Selected Date */}
                <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold text-navy">
                            {formatDate(selectedDate)}
                        </p>
                        <p className="mt-1 text-xs text-navy-muted">
                            {isToday ? "Today's schedule" : "Selected date"}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-navy-muted">
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-sky-500" />
                            Preventive
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-violet-500" />
                            Treatment
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-amber-500" />
                            Consultation
                        </span>
                    </div>
                </div>

                {/* Week View */}
                {view === "week" ? (
                    <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
                        {weekDates.map((date) => {
                            const selected =
                                getDateKey(date) === getDateKey(selectedDate);

                            return (
                                <button
                                    type="button"
                                    key={date.toISOString()}
                                    onClick={() => {
                                        setSelectedDate(date);
                                        setView("day");
                                    }}
                                    className={`min-h-36 rounded-xl border p-3 text-left transition ${selected
                                            ? "border-teal-500 bg-teal-50"
                                            : "border-slate-200 hover:border-teal-300 hover:bg-slate-50"
                                        }`}
                                >
                                    <p className="text-xs font-medium text-navy-muted">
                                        {date.toLocaleDateString("en-US", {
                                            weekday: "short",
                                        })}
                                    </p>

                                    <p className="mt-1 text-xl font-bold text-navy">
                                        {date.getDate()}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2">
                                        <span className="size-2 rounded-full bg-teal-500" />
                                        <span className="text-xs text-navy-muted">
                                            {getDateKey(date) ===
                                                getDateKey(new Date())
                                                ? appointments.length
                                                : 0}{" "}
                                            appointments
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    /* Day Agenda */
                    <div className="divide-y divide-slate-100">
                        {todayAppointments.map((appointment) => (
                            <div
                                key={appointment.id}
                                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-slate-50/70 lg:flex-row lg:items-center"
                            >
                                {/* Time */}
                                <div className="w-full shrink-0 lg:w-28">
                                    <p className="text-sm font-bold text-navy">
                                        {appointment.time}
                                    </p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        {appointment.endTime}
                                    </p>
                                </div>

                                {/* Appointment Details */}
                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                    <div
                                        className={`flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white ${appointment.color}`}
                                    >
                                        {appointment.initials}
                                    </div>

                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="truncate text-sm font-bold text-navy">
                                                {appointment.patientName}
                                            </h3>

                                            {appointment.isGuest && (
                                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                                                    Guest
                                                </span>
                                            )}
                                        </div>

                                        <p className="mt-1 text-sm text-navy-muted">
                                            {appointment.procedure}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            {appointment.id}
                                        </p>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="flex shrink-0 items-center gap-2">
                                    <span
                                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[appointment.status]}`}
                                    >
                                        {appointment.status}
                                    </span>

                                    {appointment.status === "Checked In" && (
                                        <span className="flex items-center gap-1 text-xs font-medium text-teal-700">
                                            <CircleAlert size={14} />
                                            Waiting
                                        </span>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex shrink-0 flex-wrap items-center gap-2 lg:justify-end">
                                    <button
                                        type="button"
                                        disabled={!appointment.patientId}
                                        onClick={() => {
                                            if (appointment.patientId) {
                                                router.push(
                                                    `/doctor/patients/${appointment.patientId}`
                                                );
                                            }
                                        }}
                                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193D5D] disabled:cursor-not-allowed disabled:opacity-40"
                                        title={
                                            appointment.patientId
                                                ? "Open patient chart"
                                                : "Patient chart unavailable for guest"
                                        }
                                    >
                                        <Stethoscope size={14} />
                                        Start Consultation
                                        <ArrowUpRight size={13} />
                                    </button>

                                    <button
                                        type="button"
                                        disabled
                                        title="Available after appointment API integration"
                                        className="rounded-lg border border-slate-200 p-2.5 text-slate-400 disabled:cursor-not-allowed"
                                    >
                                        <CheckCircle2 size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        disabled
                                        title="Available after booking workflow integration"
                                        className="rounded-lg border border-slate-200 p-2.5 text-slate-400 disabled:cursor-not-allowed"
                                    >
                                        <CalendarPlus size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Footer */}
                <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-navy-muted">
                        Showing {todayAppointments.length} sample appointments
                    </p>

                    <p className="text-xs text-navy-muted">
                        Appointment actions will be enabled after API integration.
                    </p>
                </div>
            </section>

            {/* Waiting Queue */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-navy">
                                Waiting Queue
                            </h2>
                            <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                                {waitingCount} Waiting
                            </span>
                        </div>

                        <p className="mt-1 text-sm text-navy-muted">
                            Patients who have checked in and are waiting for consultation.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-navy-muted">
                        <UserRound size={15} />
                        Live queue will be connected later
                    </div>
                </div>

                {todayAppointments.filter(
                    (appointment) => appointment.status === "Checked In"
                ).length > 0 ? (
                    <div className="mt-4 space-y-3">
                        {todayAppointments
                            .filter(
                                (appointment) =>
                                    appointment.status === "Checked In"
                            )
                            .map((appointment) => (
                                <div
                                    key={appointment.id}
                                    className="flex flex-col gap-3 rounded-xl border border-teal-100 bg-teal-50/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-700">
                                            {appointment.initials}
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-navy">
                                                {appointment.patientName}
                                            </p>
                                            <p className="mt-1 text-xs text-navy-muted">
                                                {appointment.procedure}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-medium text-navy-muted">
                                            {appointment.time}
                                        </span>

                                        <span className="rounded-full bg-teal-100 px-3 py-1.5 text-xs font-semibold text-teal-700">
                                            Waiting
                                        </span>
                                    </div>
                                </div>
                            ))}
                    </div>
                ) : (
                    <p className="mt-5 rounded-xl bg-slate-50 p-4 text-center text-sm text-navy-muted">
                        No patients are currently waiting.
                    </p>
                )}
            </section>
        </div>
    );
}
