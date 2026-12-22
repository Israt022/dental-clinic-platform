
"use client";

import { useEffect, useState } from "react";
import {
    CalendarDays,
    Clock,
    UserRound,
    ArrowUpRight,
    CalendarCheck,
    History,
} from "lucide-react";

import {
    PageHeading,
    Panel,
    OutlineButton,
} from "@/components/dashboard/patient/PatientUI";

import AppointmentCard from "@/components/dashboard/patient/AppointmentCard";

import {
    getPatientAppointments,
    type PatientAppointment,
} from "@/services/patientAppointments";

type AppointmentFilter = "all" | "upcoming" | "completed";

interface AppointmentCardData {
    id: string;
    doctor: string;
    procedure: string;
    date: string;
    time: string;
    status: string;
}

function formatAppointment(
    appointment: PatientAppointment
): AppointmentCardData {
    const appointmentDate = new Date(appointment.appointmentDate);

    return {
        id: `APT-${appointment.id.slice(0, 8).toUpperCase()}`,
        doctor: appointment.dentist.name,
        procedure: appointment.reason || "Dental Appointment",
        date: new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "long",
            day: "2-digit",
        }).format(appointmentDate),
        time: new Intl.DateTimeFormat("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        }).format(appointmentDate),
        status: appointment.status,
    };
}

export default function PatientAppointmentsPage() {
    const [upcomingAppointments, setUpcomingAppointments] = useState<
        PatientAppointment[]
    >([]);

    const [pastAppointments, setPastAppointments] = useState<
        PatientAppointment[]
    >([]);

    const [stats, setStats] = useState({
        total: 0,
        upcoming: 0,
        completed: 0,
    });

    const [activeFilter, setActiveFilter] =
        useState<AppointmentFilter>("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadAppointments = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getPatientAppointments();

                setUpcomingAppointments(
                    response.data.upcomingAppointments
                );

                setPastAppointments(response.data.pastAppointments);
                setStats(response.data.stats);
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Failed to load appointments."
                );
            } finally {
                setLoading(false);
            }
        };

        loadAppointments();
    }, []);

    const completedAppointments = pastAppointments.filter(
        (appointment) => appointment.status === "Completed"
    );

    const statCards = [
        {
            id: "all" as const,
            title: "Total Appointments",
            value: stats.total,
            description: "All your appointments",
            icon: CalendarDays,
            iconColor: "text-blue-700",
            iconBg: "bg-blue-50",
        },
        {
            id: "upcoming" as const,
            title: "Upcoming",
            value: stats.upcoming,
            description: "Scheduled visits",
            icon: Clock,
            iconColor: "text-teal-700",
            iconBg: "bg-teal-50",
        },
        {
            id: "completed" as const,
            title: "Completed Visits",
            value: stats.completed,
            description: "Successfully completed",
            icon: UserRound,
            iconColor: "text-emerald-700",
            iconBg: "bg-emerald-50",
        },
    ];

    const showUpcoming =
        activeFilter === "all" || activeFilter === "upcoming";

    const showHistory = activeFilter === "all";

    const displayedAppointments =
        activeFilter === "completed"
            ? completedAppointments
            : pastAppointments;

    return (
        <div className="space-y-7">
            <PageHeading
                title="My Appointments"
                description="Manage your upcoming visits and review your appointment history."
            />

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {statCards.map((card) => {
                    const Icon = card.icon;
                    const isActive = activeFilter === card.id;

                    return (
                        <button
                            key={card.id}
                            type="button"
                            onClick={() => setActiveFilter(card.id)}
                            aria-pressed={isActive}
                            className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${isActive
                                    ? "border-teal-600 bg-teal-50/50 shadow-md shadow-teal-900/5"
                                    : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-lg hover:shadow-slate-900/5"
                                }`}
                        >
                            <div className="flex items-start justify-between">
                                <div
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}
                                >
                                    <Icon
                                        size={21}
                                        className={card.iconColor}
                                    />
                                </div>

                                <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${isActive
                                            ? "bg-teal-600 text-white"
                                            : "bg-slate-50 text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-700"
                                        }`}
                                >
                                    <ArrowUpRight size={17} />
                                </div>
                            </div>

                            <div className="mt-5">
                                <p className="text-sm font-medium text-slate-500">
                                    {card.title}
                                </p>

                                <h3 className="mt-1 text-3xl font-bold tracking-tight text-[#0F2942]">
                                    {loading ? "—" : card.value}
                                </h3>

                                <p className="mt-2 text-xs text-slate-400">
                                    {card.description}
                                </p>
                            </div>

                            {isActive && (
                                <div className="absolute bottom-0 left-0 h-1 w-full bg-teal-600" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Appointment content */}
            <div className="space-y-6">
                {showUpcoming && (
                    <Panel className="p-5 sm:p-6">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div className="flex items-center gap-2">
                                    <CalendarCheck
                                        size={20}
                                        className="text-teal-600"
                                    />
                                    <h2 className="text-lg font-bold text-[#0F2942]">
                                        Upcoming Appointments
                                    </h2>
                                </div>

                                <p className="mt-1 text-sm text-slate-500">
                                    Your scheduled dental visits.
                                </p>
                            </div>

                            <OutlineButton>
                                Book Appointment
                            </OutlineButton>
                        </div>

                        {loading ? (
                            <div className="rounded-xl bg-slate-50 py-10 text-center">
                                <p className="text-sm text-slate-500">
                                    Loading appointments...
                                </p>
                            </div>
                        ) : error ? (
                            <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">
                                {error}
                            </p>
                        ) : upcomingAppointments.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-10 text-center">
                                <CalendarDays
                                    size={30}
                                    className="mx-auto mb-3 text-slate-300"
                                />
                                <h3 className="font-semibold text-[#0F2942]">
                                    No upcoming appointments
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    Your scheduled visits will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {upcomingAppointments.map(
                                    (appointment) => (
                                        <AppointmentCard
                                            key={appointment.id}
                                            appointment={formatAppointment(
                                                appointment
                                            )}
                                        />
                                    )
                                )}
                            </div>
                        )}
                    </Panel>
                )}

                {(showHistory || activeFilter === "completed") && (
                    <Panel className="p-5 sm:p-6">
                        <div className="mb-5 flex items-center gap-2">
                            <History
                                size={20}
                                className="text-teal-600"
                            />

                            <div>
                                <h2 className="text-lg font-bold text-[#0F2942]">
                                    {activeFilter === "completed"
                                        ? "Completed Visits"
                                        : "Appointment History"}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    {activeFilter === "completed"
                                        ? "Your successfully completed dental visits."
                                        : "Review your previous appointments."}
                                </p>
                            </div>
                        </div>

                        {loading ? (
                            <div className="rounded-xl bg-slate-50 py-10 text-center">
                                <p className="text-sm text-slate-500">
                                    Loading appointment history...
                                </p>
                            </div>
                        ) : error ? (
                            <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">
                                Unable to load appointment history.
                            </p>
                        ) : displayedAppointments.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-10 text-center">
                                <History
                                    size={30}
                                    className="mx-auto mb-3 text-slate-300"
                                />

                                <h3 className="font-semibold text-[#0F2942]">
                                    {activeFilter === "completed"
                                        ? "No completed visits yet"
                                        : "No appointment history"}
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    Your appointment records will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {displayedAppointments.map(
                                    (appointment) => (
                                        <AppointmentCard
                                            key={appointment.id}
                                            appointment={formatAppointment(
                                                appointment
                                            )}
                                        />
                                    )
                                )}
                            </div>
                        )}
                    </Panel>
                )}
            </div>
        </div>
    );
}
