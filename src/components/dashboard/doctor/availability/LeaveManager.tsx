
"use client";

import { useState } from "react";
import {
    CalendarDays,
    CalendarPlus,
    Pencil,
    Trash2,
} from "lucide-react";

import LeaveFormModal from "./LeaveFormModal";

import type { DentistLeave } from "@/types/doctorAvailability";

interface LeavePayload {
    startAt: string;
    endAt: string;
    reason: string;
}

interface LeaveManagerProps {
    leaves: DentistLeave[];
    saving: boolean;
    onCreate: (payload: LeavePayload) => Promise<boolean>;
    onUpdate: (
        id: string,
        payload: LeavePayload,
    ) => Promise<boolean>;
    onDelete: (id: string) => void;
}

function formatDateTime(value: string) {
    return new Date(value).toLocaleString("en-GB", {
        timeZone: "Asia/Dhaka",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

export default function LeaveManager({
    leaves,
    saving,
    onCreate,
    onUpdate,
    onDelete,
}: LeaveManagerProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingLeave, setEditingLeave] =
        useState<DentistLeave | null>(null);
    const [confirmingLeave, setConfirmingLeave] =
        useState<DentistLeave | null>(null);

    const sortedLeaves = [...leaves].sort(
        (a, b) =>
            new Date(a.startAt).getTime() -
            new Date(b.startAt).getTime(),
    );

    const closeModal = () => {
        if (saving) return;

        setModalOpen(false);
        setEditingLeave(null);
    };

    const handleCreate = () => {
        setEditingLeave(null);
        setModalOpen(true);
    };

    const handleEdit = (leave: DentistLeave) => {
        setEditingLeave(leave);
        setModalOpen(true);
    };

    const handleSave = async (payload: LeavePayload): Promise<boolean> => {
        try {
            if (editingLeave) {
                return await onUpdate(editingLeave.id, payload);
            }

            return await onCreate(payload);
        } catch {
            return false;
        }
    };

    const handleDelete = (leave: DentistLeave) => {
        if (saving) return;
        setConfirmingLeave(leave);
    };

    const confirmDelete = () => {
        if (!confirmingLeave || saving) return;

        onDelete(confirmingLeave.id);
        setConfirmingLeave(null);
    };

    return (
        <>
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                            <CalendarDays size={20} />
                        </div>

                        <div>
                            <h2 className="font-bold text-[#0F2942]">
                                Leave & Conference
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Manage your upcoming unavailable periods.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled={saving}
                        onClick={handleCreate}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <CalendarPlus size={16} />
                        Add Leave
                    </button>
                </div>

                {sortedLeaves.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-200 px-4 py-10 text-center">
                        <CalendarDays
                            size={28}
                            className="mx-auto text-gray-300"
                        />

                        <p className="mt-3 text-sm font-semibold text-[#0F2942]">
                            No upcoming leave
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                            Your upcoming leave and conference blocks will
                            appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {sortedLeaves.map((leave) => (
                            <div
                                key={leave.id}
                                className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                                            Unavailable
                                        </span>

                                        <span className="text-xs text-gray-400">
                                            {leave.reason || "Leave / Conference"}
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm font-semibold text-[#0F2942]">
                                        {formatDateTime(leave.startAt)}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Until {formatDateTime(leave.endAt)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => handleEdit(leave)}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                                    >
                                        <Pencil size={14} />
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => handleDelete(leave)}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <Trash2 size={14} />
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <LeaveFormModal
                key={editingLeave?.id ?? "new-leave"}
                open={modalOpen}
                leave={editingLeave}
                saving={saving}
                onClose={closeModal}
                onSave={handleSave}
            />

            {confirmingLeave && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                            <Trash2 size={22} />
                        </div>

                        <h3 className="mt-4 text-lg font-bold text-[#0F2942]">
                            Remove Leave Period?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Are you sure you want to remove this leave period?
                            Your weekly recurring schedule will remain unchanged.
                        </p>

                        <p className="mt-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                            {formatDateTime(confirmingLeave.startAt)}
                            {" — "}
                            {formatDateTime(confirmingLeave.endAt)}
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={saving}
                                onClick={() => setConfirmingLeave(null)}
                                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={saving}
                                onClick={confirmDelete}
                                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                            >
                                {saving ? "Removing..." : "Confirm Remove"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
