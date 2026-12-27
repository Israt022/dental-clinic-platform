"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LoaderCircle, RefreshCw, Plus } from "lucide-react";
import { toast } from "react-hot-toast";

import CalendarHeader from "@/components/dashboard/admin/calendar/CalendarHeader";
import CalendarStats from "@/components/dashboard/admin/calendar/CalendarStats";
import CalendarToolbar from "@/components/dashboard/admin/calendar/CalendarToolbar";
import CalendarGrid from "@/components/dashboard/admin/calendar/CalendarGrid";
import WaitingRoom from "@/components/dashboard/admin/calendar/WaitingRoom";
import ChairManagementModal from "@/components/dashboard/admin/calendar/ChairManagementModal";

import type {
    CalendarStatAction,
} from "@/components/dashboard/admin/calendar/CalendarStats";

import {
    getCalendarAppointments,
    getCalendarChairs,
    getWaitingRoom,
    updateCalendarAppointmentStatus,
    getCalendarSchedule,
    rescheduleCalendarAppointment,
} from "@/services/calendar";
import { WalkInBookingDrawer } from "@/components/dashboard/admin/calendar/WalkInBookingDrawer";
import { supabase } from "@/lib/supabase";

import {
    getBookingBranches,
    getBookingDoctors,
} from "@/services/appointments";
import type { CalendarScheduleData } from "@/components/dashboard/admin/calendar/calendar.types";
import {
    formatCalendarDate,
} from "@/components/dashboard/admin/calendar/calendar.data";

import type {
    CalendarAppointment,
    CalendarBranch,
    CalendarChair,
    CalendarDoctor,
    WaitingRoomPatient,
} from "@/components/dashboard/admin/calendar/calendar.types";

export default function AdminCalendarPage() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [branches, setBranches] = useState<CalendarBranch[]>([]);
    const [doctors, setDoctors] = useState<CalendarDoctor[]>([]);
    const [chairs, setChairs] = useState<CalendarChair[]>([]);
    const [appointments, setAppointments] = useState<CalendarAppointment[]>([]);
    const [waitingPatients, setWaitingPatients] = useState<WaitingRoomPatient[]>([]);

    const [branchId, setBranchId] = useState("");
    const [dentistId, setDentistId] = useState("");
    const [chairId, setChairId] = useState("");

    const [activeTab, setActiveTab] = useState<"calendar" | "waiting">("calendar");
    const [activeStat, setActiveStat] =
        useState<CalendarStatAction>("all");
    const [search, setSearch] = useState("");

    const [schedule, setSchedule] =
        useState<CalendarScheduleData | null>(null);

    const [loading, setLoading] = useState(true);
    const [waitingLoading, setWaitingLoading] = useState(false);
    const [chairModalOpen, setChairModalOpen] = useState(false);
    const [walkInOpen, setWalkInOpen] = useState(false);
    const [rescheduleTime, setRescheduleTime] = useState("10:00");
    const [rescheduleChairId, setRescheduleChairId] = useState("");
    const [rescheduling, setRescheduling] = useState(false);
    const [selectedAppointment, setSelectedAppointment] =
        useState<CalendarAppointment | null>(null);

    const dateString = formatCalendarDate(selectedDate);

    const loadInitialData = useCallback(async () => {
        try {
            const [branchData, doctorData] = await Promise.all([
                getBookingBranches(),
                getBookingDoctors(),
            ]);

            setBranches(branchData);
            setDoctors(doctorData);

            if (branchData.length === 0) {
                toast.error("No clinic branch found. Create a branch first.");
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load calendar filters."
            );
        }
    }, []);

    const loadChairs = useCallback(async () => {
        try {
            if (branchId) {
                const data = await getCalendarChairs(branchId);
                setChairs(data);
                return;
            }

            if (!branches.length) {
                setChairs([]);
                return;
            }

            const results = await Promise.all(
                branches.map((branch) => getCalendarChairs(branch.id))
            );

            setChairs(results.flat());
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Failed to load chairs."
            );
            setChairs([]);
        }
    }, [branchId, branches]);

    const loadAppointments = useCallback(async () => {
        setLoading(true);

        try {
            const data = await getCalendarAppointments({
                from: dateString,
                to: dateString,
                branchId: branchId || undefined,
                dentistId: dentistId || undefined,
                chairId: chairId || undefined,
            });

            setAppointments(data);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load appointments."
            );
            setAppointments([]);
        } finally {
            setLoading(false);
        }
    }, [dateString, branchId, dentistId, chairId]);

    const loadWaitingRoom = useCallback(async () => {
        setWaitingLoading(true);

        try {
            const data = await getWaitingRoom(dateString);
            setWaitingPatients(
                data.filter((patient) =>
                    !branchId || patient.branchId === branchId
                ).filter((patient) =>
                    !dentistId || patient.dentistId === dentistId
                ).filter((patient) =>
                    !chairId || patient.chairId === chairId
                )
            );
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load waiting room."
            );
            setWaitingPatients([]);
        } finally {
            setWaitingLoading(false);
        }
    }, [dateString, branchId, dentistId, chairId]);

    const loadSchedule = useCallback(async () => {
        if (!branches.length) {
            setSchedule(null);
            return;
        }

        try {
            const branchIds = branchId
                ? [branchId]
                : branches.map((branch) => branch.id);

            const results = await Promise.all(
                branchIds.map((id) => getCalendarSchedule(id, dateString))
            );

            const validResults = results.filter(
                (item) => item.startMinute !== null && item.endMinute !== null
            );

            if (results.length === 0) {
                setSchedule(null);
                return;
            }

            const doctorMap = new Map<
                string,
                CalendarScheduleData["doctors"][number]
            >();

            results.forEach((result) => {
                result.doctors.forEach((doctor) => {
                    const existing = doctorMap.get(doctor.id);

                    if (existing) {
                        existing.schedules.push(...doctor.schedules);
                        existing.leaves.push(...doctor.leaves);
                    } else {
                        doctorMap.set(doctor.id, {
                            ...doctor,
                            schedules: [...doctor.schedules],
                            leaves: [...doctor.leaves],
                        });
                    }
                });
            });

            setSchedule({
                ...results[0],
                startMinute:
                    validResults.length > 0
                        ? Math.min(
                            ...validResults.map((item) => item.startMinute!)
                        )
                        : null,
                endMinute:
                    validResults.length > 0
                        ? Math.max(
                            ...validResults.map((item) => item.endMinute!)
                        )
                        : null,
                doctors: Array.from(doctorMap.values()),
                chairs: results.flatMap((item) => item.chairs),
            });
        } catch (error) {
            setSchedule(null);
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load dentist schedule."
            );
        }
    }, [branchId, branches, dateString]);

    useEffect(() => {
        void loadSchedule();
    }, [loadSchedule]);

    useEffect(() => {
        void loadInitialData();
    }, [loadInitialData]);

    useEffect(() => {
        void loadChairs();
    }, [loadChairs]);

    useEffect(() => {
        void loadAppointments();
    }, [loadAppointments]);

    useEffect(() => {
        void loadWaitingRoom();
    }, [loadWaitingRoom]);

    // Subscribe to Supabase Realtime updates on appointments
    useEffect(() => {
        const channel = supabase
            .channel("admin-calendar-appointments")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "appointments" },
                () => {
                    void loadAppointments();
                    void loadWaitingRoom();
                },
            )
            .subscribe();

        return () => {
            void supabase.removeChannel(channel);
        };
    }, [loadAppointments, loadWaitingRoom]);

    const filteredAppointments = useMemo(() => {
        const normalizedSearch = (search ?? "").trim().toLowerCase();

        return appointments.filter((appointment) => {
            const patientName = (
                appointment.patientName ??
                (appointment as { patient?: { name?: string | null } }).patient?.name ??
                ""
            ).toLowerCase();
            const dentistName = (
                appointment.dentistName ??
                (appointment as { dentist?: { name?: string | null } }).dentist?.name ??
                ""
            ).toLowerCase();
            const statusText = String(appointment.status ?? "").toLowerCase();

            const matchesSearch =
                !normalizedSearch ||
                patientName.includes(normalizedSearch) ||
                dentistName.includes(normalizedSearch) ||
                statusText.includes(normalizedSearch);

            const matchesStat =
                activeStat === "confirmed"
                    ? appointment.status === "Confirmed"
                    : true;

            return matchesSearch && matchesStat;
        });
    }, [appointments, search, activeStat]);

    const handleStatusChange = async (
        id: string,
        status: "InProgress"
    ) => {
        try {
            await updateCalendarAppointmentStatus({ id, status });
            toast.success("Appointment status updated.");
            await Promise.all([loadAppointments(), loadWaitingRoom()]);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update appointment."
            );
        }
    };

    const handleAppointmentStatus = async (
        status: CalendarAppointment["status"]
    ) => {
        if (!selectedAppointment) return;

        try {
            await updateCalendarAppointmentStatus({
                id: selectedAppointment.id,
                status,
            });

            toast.success("Appointment status updated.");
            setSelectedAppointment(null);
            await Promise.all([loadAppointments(), loadWaitingRoom()]);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update appointment."
            );
        }
    };

    return (
        <div className="space-y-6 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex-1">
                    <CalendarHeader
                        onManageChairs={() => setChairModalOpen(true)}
                    />
                </div>
                <button
                    type="button"
                    onClick={() => setWalkInOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-hover"
                >
                    <Plus className="size-4" />
                    Walk-In / Phone Booking
                </button>
            </div>

            <CalendarStats
                appointments={appointments}
                chairs={chairs}
                waitingCount={waitingPatients.length}
                activeStat={activeStat}
                onStatClick={(action) => {
                    setActiveStat(action);

                    if (action === "waiting") {
                        setActiveTab("waiting");
                    } else {
                        setActiveTab("calendar");
                    }

                    setChairModalOpen(false);
                }}
            />

            <CalendarToolbar
                date={selectedDate}
                activeTab={activeTab}
                waitingCount={waitingPatients.length}
                search={search}
                branches={branches}
                doctors={doctors}
                chairs={chairs}
                branchId={branchId}
                dentistId={dentistId}
                chairId={chairId}
                onDateChange={(days) =>
                    setSelectedDate((previous) => {
                        const next = new Date(previous);
                        next.setDate(next.getDate() + days);
                        return next;
                    })
                }
                onToday={() => setSelectedDate(new Date())}
                onTabChange={setActiveTab}
                onSearchChange={setSearch}
                onBranchChange={(value) => {
                    setBranchId(value);
                    setDentistId("");
                    setChairId("");
                }}
                onDoctorChange={setDentistId}
                onChairChange={setChairId}
            />

            <div className="flex justify-end gap-3">
                {/* ADD: Chair creation button */}
                <button
                    type="button"
                    onClick={() => setChairModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-medium text-white hover:bg-[#0D9488]"
                >
                    <Plus size={16} />
                    Add Chair
                </button>

                {/* EXISTING: Refresh button */}
                <button
                    type="button"
                    onClick={() =>
                        void Promise.all([
                            loadAppointments(),
                            loadWaitingRoom(),
                            loadChairs(),
                        ])
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-navy hover:bg-slate-50"
                >
                    <RefreshCw size={15} />
                    Refresh
                </button>
            </div>

            {activeTab === "calendar" ? (
                loading ? (
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-16 text-sm text-slate-500">
                        <LoaderCircle size={18} className="animate-spin" />
                        Loading appointments...
                    </div>
                ) : (
                    <CalendarGrid
                        appointments={filteredAppointments}
                        chairs={chairs}
                        schedule={schedule}
                        onAppointmentClick={setSelectedAppointment}
                    />
                )
            ) : (
                <WaitingRoom
                    patients={waitingPatients}
                    loading={waitingLoading}
                    onStatusChange={handleStatusChange}
                />
            )}


            <ChairManagementModal
                open={chairModalOpen}
                onClose={() => setChairModalOpen(false)}
                branches={branches}
                chairs={chairs}
                onRefresh={() => void loadChairs()}
            />

            <WalkInBookingDrawer
                open={walkInOpen}
                onClose={() => setWalkInOpen(false)}
                defaultDate={dateString}
                branches={branches}
                doctors={doctors}
                chairs={chairs}
                onBooked={async () => {
                    await Promise.all([loadAppointments(), loadWaitingRoom()]);
                }}
            />

            {selectedAppointment && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
                    <button
                        className="absolute inset-0"
                        onClick={() => setSelectedAppointment(null)}
                        aria-label="Close appointment details"
                    />

                    <div className="relative h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold text-navy">
                                Appointment Details
                            </h2>
                            <button
                                onClick={() => setSelectedAppointment(null)}
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
                            >
                                Close
                            </button>
                        </div>

                        <div className="mt-6 space-y-4">
                            <Detail label="Patient" value={selectedAppointment.patientName} />
                            <Detail label="Phone" value={selectedAppointment.patientPhone || "Not provided"} />
                            <Detail label="Dentist" value={selectedAppointment.dentistName} />
                            <Detail label="Service" value={selectedAppointment.serviceName} />
                            <Detail label="Branch" value={selectedAppointment.branchName || "Not assigned"} />
                            <Detail label="Chair" value={selectedAppointment.chairName || "Not assigned"} />
                            <Detail
                                label="Date & Time"
                                value={new Date(selectedAppointment.appointmentDate).toLocaleString()}
                            />
                            <Detail label="Payment Status" value={selectedAppointment.paymentStatus} />
                            <Detail
                                label="Total Amount"
                                value={`৳${selectedAppointment.totalAmount}`}
                            />
                            <Detail label="Status" value={selectedAppointment.status} />
                        </div>

                        <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <p className="text-sm font-semibold text-navy">
                                Reschedule / Move Chair
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                <input
                                    type="time"
                                    value={rescheduleTime}
                                    onChange={(e) => setRescheduleTime(e.target.value)}
                                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                                />
                                <select
                                    value={rescheduleChairId || selectedAppointment.chairId || ""}
                                    onChange={(e) => setRescheduleChairId(e.target.value)}
                                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                                >
                                    <option value="">Keep Chair</option>
                                    {chairs.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button
                                type="button"
                                disabled={rescheduling}
                                onClick={async () => {
                                    setRescheduling(true);
                                    try {
                                        const iso = new Date(`${dateString}T${rescheduleTime}:00+06:00`).toISOString();
                                        await rescheduleCalendarAppointment(selectedAppointment.id, {
                                            appointmentDate: iso,
                                            chairId: rescheduleChairId || selectedAppointment.chairId || undefined,
                                        });
                                        toast.success("Appointment rescheduled.");
                                        setSelectedAppointment(null);
                                        await Promise.all([loadAppointments(), loadWaitingRoom()]);
                                    } catch (err) {
                                        toast.error(
                                            err instanceof Error ? err.message : "Reschedule failed.",
                                        );
                                    } finally {
                                        setRescheduling(false);
                                    }
                                }}
                                className="w-full rounded-lg bg-navy py-2 text-xs font-semibold text-white hover:bg-navy/90 disabled:opacity-60"
                            >
                                {rescheduling ? "Rescheduling..." : "Save New Slot"}
                            </button>
                        </div>

                        <div className="mt-6 space-y-3">
                            <p className="text-sm font-semibold text-navy">
                                Update Status
                            </p>

                            <div className="grid grid-cols-2 gap-2">
                                {(
                                    [
                                        "Confirmed",
                                        "CheckedIn",
                                        "InProgress",
                                        "Completed",
                                        "FollowUp",
                                        "Cancelled",
                                    ] as const
                                ).map((status) => (
                                    <button
                                        key={status}
                                        disabled={selectedAppointment.status === status}
                                        onClick={() => void handleAppointmentStatus(status)}
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy hover:border-teal-600 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function Detail({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
            <span className="text-sm text-slate-500">{label}</span>
            <span className="text-right text-sm font-medium text-navy">
                {value}
            </span>
        </div>
    );
}
