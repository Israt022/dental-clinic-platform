"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, CalendarDays, CalendarOff, CheckCircle2, RefreshCw, Clock3 } from "lucide-react";

import AvailabilityHeader from "@/components/dashboard/doctor/availability/AvailabilityHeader";
import BranchSelector from "@/components/dashboard/doctor/availability/BranchSelector";
import WeeklySchedule from "@/components/dashboard/doctor/availability/WeeklySchedule";
import LeaveManager from "@/components/dashboard/doctor/availability/LeaveManager";
import AvailabilityTabs from "@/components/dashboard/doctor/availability/AvailabilityTabs";
import toast from "react-hot-toast";
import {
    createDoctorLeave,
    deleteDoctorLeave,
    getDoctorAvailability,
    updateDoctorLeave,
    updateWeeklyAvailability,
} from "@/services/doctorAvailability";

import type {
    AvailabilityBranch,
    DentistLeave,
    WeeklyShift,
} from "@/types/doctorAvailability";

type LeaveFormPayload = {
    startAt: string;
    endAt: string;
    reason: string;
};


const normalizeSchedule = (items: WeeklyShift[]) =>
    JSON.stringify(
        [...items]
            .sort(
                (a, b) =>
                    a.dayOfWeek - b.dayOfWeek ||
                    a.startMinute - b.startMinute,
            )
            .map((item) => ({
                dayOfWeek: item.dayOfWeek,
                startMinute: item.startMinute,
                endMinute: item.endMinute,
                isActive: item.isActive ?? true,
                breaks: [...(item.breaks ?? [])]
                    .sort((a, b) => a.startMinute - b.startMinute)
                    .map((breakItem) => ({
                        startMinute: breakItem.startMinute,
                        endMinute: breakItem.endMinute,
                        label: breakItem.label ?? null,
                    })),
            })),
    );


export default function DoctorAvailabilityPage() {
    const [branches, setBranches] = useState<AvailabilityBranch[]>([]);
    const [selectedBranchId, setSelectedBranchId] = useState("");

    // Keep every branch's schedules in state. The selected branch is derived
    // from this collection, so changing branches never discards other data.
    const [allSchedules, setAllSchedules] = useState<WeeklyShift[]>([]);
    const [originalSchedules, setOriginalSchedules] = useState<WeeklyShift[]>([]);
    const [leaves, setLeaves] = useState<DentistLeave[]>([]);

    const [loading, setLoading] = useState(true);
    const [savingSchedule, setSavingSchedule] = useState(false);
    const [savingLeave, setSavingLeave] = useState(false);

    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const selectedBranch = useMemo(
        () => branches.find((branch) => branch.id === selectedBranchId) ?? null,
        [branches, selectedBranchId],
    );

    const schedules = useMemo(
        () =>
            allSchedules.filter(
                (schedule) => schedule.branchId === selectedBranchId,
            ),
        [allSchedules, selectedBranchId],
    );

    const originalBranchSchedules = useMemo(
        () =>
            originalSchedules.filter(
                (schedule) => schedule.branchId === selectedBranchId,
            ),
        [originalSchedules, selectedBranchId],
    );

    const hasScheduleChanges = useMemo(
        () =>
            normalizeSchedule(schedules) !==
            normalizeSchedule(originalBranchSchedules),
        [schedules, originalBranchSchedules],
    );

    const fetchAvailability = useCallback(
        async (preferredBranchId?: string) => {
            setLoading(true);
            setError("");

            try {
                const response = await getDoctorAvailability();
                const data = response.data;
                const nextBranches = data.branches ?? [];
                const nextSchedules = data.schedules ?? [];

                const nextBranchId =
                    preferredBranchId &&
                        nextBranches.some(
                            (branch) => branch.id === preferredBranchId,
                        )
                        ? preferredBranchId
                        : nextBranches[0]?.id ?? "";

                setBranches(nextBranches);
                setAllSchedules(nextSchedules);
                setOriginalSchedules(nextSchedules);
                setLeaves(data.leaves ?? []);
                setSelectedBranchId(nextBranchId);
            } catch (err) {
                setBranches([]);
                setAllSchedules([]);
                setOriginalSchedules([]);
                setLeaves([]);
                setSelectedBranchId("");

                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load availability.",
                );
            } finally {
                setLoading(false);
            }
        },
        [],
    );

    useEffect(() => {
        void fetchAvailability();
    }, [fetchAvailability]);

    const handleScheduleChange = (updatedBranchSchedules: WeeklyShift[]) => {
        setAllSchedules((current) => [
            ...current.filter(
                (schedule) => schedule.branchId !== selectedBranchId,
            ),
            ...updatedBranchSchedules.map((schedule) => ({
                ...schedule,
                branchId: selectedBranchId,
            })),
        ]);
    };

    const handleSaveSchedule = async () => {
        if (!selectedBranchId) {
            setError("Please select a clinic branch.");
            return;
        }

        setSavingSchedule(true);
        setError("");
        setNotice("");

        try {
            const payload = {
                shifts: schedules.map((shift) => ({
                    dayOfWeek: shift.dayOfWeek,
                    startMinute: shift.startMinute,
                    endMinute: shift.endMinute,
                    isActive: shift.isActive ?? true,
                    breaks: shift.breaks.map((item) => ({
                        startMinute: item.startMinute,
                        endMinute: item.endMinute,
                        label: item.label ?? null,
                    })),
                })),
            };


            const response = await updateWeeklyAvailability(
                selectedBranchId,
                payload,
            );

            const updatedSchedules = response.data?.schedules ?? [];

            setAllSchedules((current) => [
                ...current.filter(
                    (item) => item.branchId !== selectedBranchId,
                ),
                ...updatedSchedules,
            ]);
            setOriginalSchedules((current) => [
                ...current.filter(
                    (item) => item.branchId !== selectedBranchId,
                ),
                ...updatedSchedules,
            ]);

            const affectedCount =
                response.data?.affectedAppointmentCount ?? 0;

            setNotice(
                affectedCount > 0
                    ? `Weekly schedule updated. ${affectedCount} existing appointment(s) may need rescheduling. Reception has been alerted.`
                    : response.message ||
                    "Weekly schedule updated successfully.",
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update weekly schedule.",
            );
        } finally {
            setSavingSchedule(false);
        }
    };

    const handleCreateLeave = async (
        payload: LeaveFormPayload,
    ): Promise<boolean> => {
        setSavingLeave(true);
        setError("");
        setNotice("");

        try {
            const response = await createDoctorLeave({
                startAt: payload.startAt,
                endAt: payload.endAt,
                reason: payload.reason.trim() || null,
            });

            const refreshed = await getDoctorAvailability();

            setBranches(refreshed.data.branches ?? []);
            setAllSchedules(refreshed.data.schedules ?? []);
            setOriginalSchedules(refreshed.data.schedules ?? []);
            setLeaves(refreshed.data.leaves ?? []);

            const affectedCount =
                response.data?.affectedAppointmentCount ?? 0;

            toast.success(
                affectedCount > 0
                    ? `Leave created. ${affectedCount} appointment(s) may need rescheduling. Reception has been alerted.`
                    : response.message || "Leave created successfully.",
            );

            return true;
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Failed to create leave.";

            setError(message);
            toast.error(message);

            return false;
        } finally {
            setSavingLeave(false);
        }
    };


    const handleUpdateLeave = async (
        id: string,
        payload: LeaveFormPayload,
    ): Promise<boolean> => {
        setSavingLeave(true);
        setError("");
        setNotice("");

        try {
            const response = await updateDoctorLeave(id, {
                startAt: payload.startAt,
                endAt: payload.endAt,
                reason: payload.reason.trim() || null,
            });

            // Refresh availability data
            const refreshed = await getDoctorAvailability();

            setBranches(refreshed.data.branches ?? []);
            setAllSchedules(refreshed.data.schedules ?? []);
            setOriginalSchedules(refreshed.data.schedules ?? []);
            setLeaves(refreshed.data.leaves ?? []);

            const affectedCount =
                response.data?.affectedAppointmentCount ?? 0;

            toast.success(
                affectedCount > 0
                    ? `Leave updated. ${affectedCount} existing appointment(s) may need rescheduling. Reception has been alerted.`
                    : response.message || "Leave updated successfully.",
            );

            return true;
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Failed to update leave.";

            setError(message);
            toast.error(message);

            return false;
        } finally {
            setSavingLeave(false);
        }
    };


    const handleDeleteLeave = async (id: string) => {
        setSavingLeave(true);
        setError("");
        setNotice("");

        try {
            const response = await deleteDoctorLeave(id);

            setLeaves((current) =>
                current.filter((leave) => leave.id !== id),
            );

            setNotice(response.message || "Leave removed successfully.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to remove leave.",
            );
        } finally {
            setSavingLeave(false);
        }
    };


    return (
        <div className="mx-auto w-full max-w-7xl space-y-6 pb-8">
            {/* Page Header */}
            <AvailabilityHeader
                onRefresh={() => void fetchAvailability(selectedBranchId)}
                refreshing={loading}
            />

            {/* Feedback */}
            {error && (
                <div
                    role="alert"
                    className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
                >
                    <div className="flex items-center gap-2 text-sm text-red-700">
                        <AlertCircle size={17} className="shrink-0" />
                        <p>{error}</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => void fetchAvailability(selectedBranchId)}
                        disabled={loading}
                        className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                    >
                        Retry
                    </button>
                </div>
            )}

            {notice && (
                <div
                    role="status"
                    className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3"
                >
                    <div className="flex items-start gap-2 text-sm text-emerald-700">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                        <p>{notice}</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {loading ? (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white">
                    <div className="size-9 animate-spin rounded-full border-4 border-gray-200 border-t-[#0D9488]" />
                    <p className="mt-4 text-sm text-gray-500">
                        Loading availability...
                    </p>
                </div>
            ) : branches.length === 0 ? (
                <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                        <RefreshCw size={24} />
                    </div>

                    <h2 className="mt-4 text-lg font-bold text-[#0F2942]">
                        No assigned clinic branch
                    </h2>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                        Your active clinic branch assignment was not found.
                        Please contact your clinic administrator.
                    </p>

                    <button
                        type="button"
                        onClick={() => void fetchAvailability()}
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#183D5C]"
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>
            ) : (
                <>
                    {/* Branch Selection */}
                    <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Current clinic branch
                                </p>

                                <h2 className="mt-1 text-base font-bold text-[#0F2942]">
                                    {selectedBranch?.name ?? "Select a branch"}
                                </h2>

                                {selectedBranch?.timezone && (
                                    <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                                        <Clock3 size={13} className="shrink-0" />
                                        {selectedBranch.timezone}
                                    </p>
                                )}
                            </div>

                            <div className="w-full sm:w-72">
                                <BranchSelector
                                    branches={branches}
                                    selectedBranchId={selectedBranchId}
                                    onChange={setSelectedBranchId}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Summary Cards */}
                    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                                <CalendarDays size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Working days
                                </p>
                                <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">
                                    {
                                        new Set(
                                            schedules
                                                .filter((item) => item.isActive !== false)
                                                .map((item) => item.dayOfWeek),
                                        ).size
                                    }
                                </h3>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                <CalendarOff size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Leave records
                                </p>
                                <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">
                                    {leaves.length}
                                </h3>
                            </div>
                        </div>
                    </section>

                    {/* Main Availability Content */}
                    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                        <AvailabilityTabs
                            leaves={leaves}
                            weeklyContent={
                                <div className="space-y-5">
                                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <h3 className="text-base font-bold text-[#0F2942]">
                                                Weekly working hours
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500">
                                                Configure your recurring shifts and break times.
                                            </p>
                                        </div>

                                        {hasScheduleChanges && (
                                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
                                                <AlertCircle size={13} />
                                                Unsaved changes
                                            </span>
                                        )}
                                    </div>

                                    <WeeklySchedule
                                        shifts={schedules}
                                        saving={savingSchedule}
                                        onChange={handleScheduleChange}
                                        onSave={() => void handleSaveSchedule()}
                                    />
                                </div>
                            }
                            leaveContent={
                                <div className="space-y-5">
                                    <div>
                                        <h3 className="text-base font-bold text-[#0F2942]">
                                            Leave & time off
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Manage your leaves, conferences and unavailable dates.
                                        </p>
                                    </div>

                                    <LeaveManager
                                        leaves={leaves}
                                        saving={savingLeave}
                                        onCreate={handleCreateLeave}
                                        onUpdate={handleUpdateLeave}
                                        onDelete={(id) => void handleDeleteLeave(id)}
                                    />
                                </div>
                            }
                        />
                    </section>
                </>
            )}
        </div>
    );

}
