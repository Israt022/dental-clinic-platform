
"use client";

import { useEffect, useState } from "react";
import { Armchair, LoaderCircle, Plus, X } from "lucide-react";
import { toast } from "react-hot-toast";
import {
    createCalendarChair,
    updateCalendarChair,
} from "@/services/calendar";
import type {
    ChairManagementModalProps,
    CalendarChair,
} from "./calendar.types";

export default function ChairManagementModal({
    open,
    onClose,
    branches,
    chairs,
    onRefresh,
}: ChairManagementModalProps) {
    const [branchId, setBranchId] = useState("");
    const [name, setName] = useState("");
    const [code, setCode] = useState("");
    const [editing, setEditing] = useState<CalendarChair | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!branchId && branches.length) {
            setBranchId(branches[0].id);
        }
    }, [branches, branchId]);

    if (!open) return null;

    const resetForm = () => {
        setName("");
        setCode("");
        setEditing(null);
    };

    const handleEdit = (chair: CalendarChair) => {
        setEditing(chair);
        setBranchId(chair.branchId);
        setName(chair.name);
        setCode(chair.code);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);

        try {
            if (editing) {
                await updateCalendarChair({
                    id: editing.id,
                    name: name.trim(),
                    code: code.trim(),
                });
                toast.success("Chair updated.");
            } else {
                await createCalendarChair({
                    branchId,
                    name: name.trim(),
                    code: code.trim(),
                });
                toast.success("Chair created.");
            }

            resetForm();
            onRefresh();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Chair operation failed."
            );
        } finally {
            setLoading(false);
        }
    };

    const toggleActive = async (chair: CalendarChair) => {
        try {
            await updateCalendarChair({
                id: chair.id,
                isActive: !chair.isActive,
            });
            toast.success(
                chair.isActive ? "Chair deactivated." : "Chair activated."
            );
            onRefresh();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Update failed."
            );
        }
    };

    const inputClass =
        "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 p-5">
                    <div>
                        <h2 className="text-lg font-bold text-navy">
                            Chair Management
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Manage clinic treatment chairs.
                        </p>
                    </div>
                    <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100">
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-5 p-5">
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-3 rounded-lg border border-slate-200 p-4"
                    >
                        <h3 className="font-semibold text-navy">
                            {editing ? "Edit Chair" : "Add New Chair"}
                        </h3>

                        <select
                            required
                            disabled={!!editing}
                            value={branchId}
                            onChange={(e) => setBranchId(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">Select branch</option>
                            {branches.map((branch) => (
                                <option key={branch.id} value={branch.id}>
                                    {branch.name}
                                </option>
                            ))}
                        </select>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <input
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Chair name"
                                className={inputClass}
                            />
                            <input
                                required
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                placeholder="Chair code"
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <button
                                disabled={loading || !branchId}
                                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                            >
                                {loading ? (
                                    <LoaderCircle size={16} className="animate-spin" />
                                ) : (
                                    <Plus size={16} />
                                )}
                                {editing ? "Save Changes" : "Add Chair"}
                            </button>

                            {editing && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm"
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>

                    <div>
                        <h3 className="mb-3 font-semibold text-navy">
                            Existing Chairs ({chairs.length})
                        </h3>

                        {chairs.length === 0 ? (
                            <p className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
                                No chairs found for this branch.
                            </p>
                        ) : (
                            <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
                                {chairs.map((chair) => (
                                    <div
                                        key={chair.id}
                                        className="flex flex-wrap items-center justify-between gap-3 p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                                                <Armchair size={19} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-navy">
                                                    {chair.name}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {chair.code}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${chair.isActive
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-slate-100 text-slate-500"
                                                    }`}
                                            >
                                                {chair.isActive ? "Active" : "Inactive"}
                                            </span>

                                            <button
                                                onClick={() => handleEdit(chair)}
                                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => toggleActive(chair)}
                                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
                                            >
                                                {chair.isActive ? "Deactivate" : "Activate"}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
