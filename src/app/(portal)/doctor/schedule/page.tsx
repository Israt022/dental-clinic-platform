"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

import ScheduleHeader from "@/components/dashboard/doctor/schedule/ScheduleHeader";
import ScheduleStats from "@/components/dashboard/doctor/schedule/ScheduleStats";
import ScheduleToolbar from "@/components/dashboard/doctor/schedule/ScheduleToolbar";
import WeekView from "@/components/dashboard/doctor/schedule/WeekView";
import AppointmentAgenda from "@/components/dashboard/doctor/schedule/AppointmentAgenda";
import WaitingQueue from "@/components/dashboard/doctor/schedule/WaitingQueue";

import {
    getDoctorSchedule,
    type DoctorScheduleResponse,
} from "@/services/doctorSchedule";

import type { AppointmentRowData } from "@/components/dashboard/doctor/schedule/AppointmentRow";

type ScheduleView = "day" | "week";

function formatDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getWeekDates(date: Date) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - start.getDay());

    return Array.from({ length: 7 }, (_, index) => {
        const current = new Date(start);
        current.setDate(start.getDate() + index);
        return current;
    });
}

export default function DoctorSchedulePage() {
    const router = useRouter();

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [view, setView] = useState<ScheduleView>("day");

    const [schedule, setSchedule] =
        useState<DoctorScheduleResponse["data"] | null>(null);

    const [weeklyAppointments, setWeeklyAppointments] = useState<
        AppointmentRowData[]
    >([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchSchedule = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            if (view === "day") {
                const response = await getDoctorSchedule(
                    formatDate(selectedDate),
                );

                setSchedule(response.data);
                setWeeklyAppointments([]);
                return;
            }

            const dates = getWeekDates(selectedDate);

            const responses = await Promise.all(
                dates.map((date) => getDoctorSchedule(formatDate(date))),
            );

            const selectedResponse = responses.find(
                (response) =>
                    response.data.date === formatDate(selectedDate),
            );

            if (!selectedResponse) {
                throw new Error("Selected date schedule could not be loaded.");
            }

            setSchedule(selectedResponse.data);

            const allAppointments = responses.flatMap(
                (response) => response.data.appointments,
            );

            setWeeklyAppointments(allAppointments);
        } catch (err) {
            setSchedule(null);
            setWeeklyAppointments([]);

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load doctor schedule.",
            );
        } finally {
            setLoading(false);
        }
    }, [selectedDate, view]);

    useEffect(() => {
        void fetchSchedule();
    }, [fetchSchedule]);

    const agendaAppointments = useMemo<AppointmentRowData[]>(() => {
        if (!schedule) return [];

        return schedule.appointments.map((appointment) => ({
            id: appointment.id,
            appointmentDate: appointment.appointmentDate,
            status: appointment.status,
            patient: {
                id: appointment.patient.id,
                name: appointment.patient.name,
                phone: appointment.patient.phone,
                isGuest: appointment.patient.isGuest,
            },
            procedure: appointment.procedure,
        }));
    }, [schedule]);

    const waitingAppointments = useMemo<AppointmentRowData[]>(() => {
        if (!schedule) return [];

        return schedule.waitingQueue.map((appointment) => ({
            id: appointment.id,
            appointmentDate: appointment.appointmentDate,
            status: appointment.status,
            patient: {
                id: appointment.patient.id,
                name: appointment.patient.name,
                phone: appointment.patient.phone,
                isGuest: appointment.patient.isGuest,
            },
            procedure: appointment.procedure,
        }));
    }, [schedule]);

    const weekViewAppointments = useMemo(() => {
        if (view === "week") return weeklyAppointments;

        return agendaAppointments;
    }, [view, weeklyAppointments, agendaAppointments]);

    const handleStartConsultation = (
        appointment: AppointmentRowData,
    ) => {
        if (!appointment.patient.id) return;

        router.push(
            `/doctor/patients/${appointment.patient.id}`,
        );
    };

    return (
        <div className="space-y-6">
            <ScheduleHeader />

            {error && (
                <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-red-700">{error}</p>

                    <button
                        onClick={fetchSchedule}
                        className="inline-flex items-center gap-2 self-start rounded-lg bg-white px-3 py-2 text-sm font-semibold text-red-700 shadow-sm hover:bg-red-100"
                    >
                        <RefreshCw size={15} />
                        Retry
                    </button>
                </div>
            )}

            {loading ? (
                <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-100 bg-white">
                    <div className="text-center">
                        <div className="mx-auto size-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#0D9488]" />
                        <p className="mt-3 text-sm text-gray-500">
                            Loading your schedule...
                        </p>
                    </div>
                </div>
            ) : schedule ? (
                <>
                    <ScheduleStats
                        total={schedule.stats.total}
                        waiting={schedule.stats.waiting}
                        completed={schedule.stats.completed}
                        nextPatient={schedule.nextPatient}
                    />

                    <section className="space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div>
                            <h2 className="text-lg font-bold text-[#0F2942]">
                                Appointment Schedule
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Manage your daily and weekly appointments.
                            </p>
                        </div>

                        <ScheduleToolbar
                            view={view}
                            selectedDate={selectedDate}
                            onViewChange={setView}
                            onDateChange={setSelectedDate}
                        />

                        {view === "week" && (
                            <WeekView
                                selectedDate={selectedDate}
                                appointments={weekViewAppointments}
                                onDateSelect={setSelectedDate}
                            />
                        )}

                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="font-semibold text-[#0F2942]">
                                    {view === "week"
                                        ? "Selected Day Agenda"
                                        : "Today's Agenda"}
                                </h3>

                                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                                    {agendaAppointments.length} Appointments
                                </span>
                            </div>

                            <AppointmentAgenda
                                appointments={agendaAppointments}
                                onStartConsultation={handleStartConsultation}
                            />
                        </div>
                    </section>

                    <WaitingQueue appointments={waitingAppointments} />
                </>
            ) : (
                !error && (
                    <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center">
                        <p className="font-semibold text-[#0F2942]">
                            Schedule unavailable
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            No schedule data could be loaded.
                        </p>
                    </div>
                )
            )}
        </div>
    );
}
