"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Users, RefreshCw, AlertCircle } from "lucide-react";

import StaffStats from "@/components/dashboard/admin/staff/StaffStats";
import StaffTable from "@/components/dashboard/admin/staff/StaffTable";
import StaffFilters from "@/components/dashboard/admin/staff/StaffFilters";
import StaffInviteModal from "@/components/dashboard/admin/staff/StaffInviteModal";

import {
    getStaffMembers,
    inviteStaff,
    updateStaffStatus,
    type StaffMember,
} from "@/services/staff";

import { supabase } from "@/lib/supabase";

export default function StaffManagementPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const [isInviteOpen, setIsInviteOpen] = useState(false);

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("All");
    const [status, setStatus] = useState("All");

    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    // Fetch current user and staff list
    const fetchStaff = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const [
                {
                    data: { user },
                    error: userError,
                },
                staffData,
            ] = await Promise.all([
                supabase.auth.getUser(),
                getStaffMembers(),
            ]);

            if (userError) {
                throw userError;
            }

            setCurrentUserId(user?.id ?? null);
            setStaff(staffData);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load staff members.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchStaff();
    }, [fetchStaff]);

    // Search and filters
    const filteredStaff = useMemo(() => {
        return staff.filter((member) => {
            const searchValue = search.toLowerCase().trim();

            const matchesSearch =
                !searchValue ||
                member.name.toLowerCase().includes(searchValue) ||
                member.email.toLowerCase().includes(searchValue) ||
                (member.phone ?? "").toLowerCase().includes(searchValue);

            const matchesRole =
                role === "All" || member.role === role;

            const matchesStatus =
                status === "All" ||
                (status === "Active" && member.isActive) ||
                (status === "Inactive" && !member.isActive);

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [staff, search, role, status]);

    // Statistics
    const stats = useMemo(() => ({
        total: staff.length,
        active: staff.filter((member) => member.isActive).length,
        inactive: staff.filter((member) => !member.isActive).length,
        dentists: staff.filter((member) => member.role === "Dentist").length,
    }), [staff]);

    // Invite staff member
    const handleInvite = async (payload: {
        name: string;
        email: string;
        role: "Dentist" | "Receptionist";
    }) => {
        const result = await inviteStaff(payload);

        setStaff((previous) => [result.data, ...previous]);
        setNotice("Staff invitation sent successfully.");
        setError("");
    };

    // Activate or deactivate staff
    const handleStatusChange = async (
        id: string,
        isActive: boolean,
    ) => {
        const confirmed = window.confirm(
            `Are you sure you want to ${isActive ? "activate" : "deactivate"} this staff account?`,
        );

        if (!confirmed) return;

        try {
            setUpdatingId(id);
            setError("");
            setNotice("");

            const result = await updateStaffStatus(id, isActive);

            setStaff((previous) =>
                previous.map((member) =>
                    member.id === id
                        ? { ...member, ...result.data }
                        : member,
                ),
            );

            setNotice(result.message || "Staff status updated successfully.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update staff status.",
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-7">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                            <Users className="size-5" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-navy">
                                Staff Management
                            </h1>
                            <p className="mt-0.5 text-sm text-navy-muted">
                                Manage your clinic team and staff access.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={() => void fetchStaff()}
                        disabled={loading}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-clinical bg-white px-4 text-sm font-semibold text-navy transition hover:bg-ice disabled:opacity-50"
                    >
                        <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
                        Refresh
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setNotice("");
                            setIsInviteOpen(true);
                        }}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal/90"
                    >
                        <Plus className="size-4" />
                        Invite Staff
                    </button>
                </div>
            </div>

            {/* Feedback */}
            {error && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {notice && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <p>{notice}</p>
                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        className="font-semibold"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Statistics */}
            <StaffStats
                total={stats.total}
                active={stats.active}
                inactive={stats.inactive}
                dentists={stats.dentists}
            />

            {/* Staff List */}
            <section className="space-y-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold text-navy">
                        All Staff Members
                    </h2>
                    <p className="text-sm text-navy-muted">
                        View, search, filter and manage your clinic staff.
                    </p>
                </div>

                <StaffFilters
                    search={search}
                    onSearchChange={setSearch}
                    role={role}
                    onRoleChange={setRole}
                    status={status}
                    onStatusChange={setStatus}
                />

                {loading ? (
                    <div className="rounded-2xl border border-border-clinical bg-white py-16 text-center">
                        <RefreshCw className="mx-auto size-7 animate-spin text-teal" />
                        <p className="mt-3 text-sm text-navy-muted">
                            Loading staff members...
                        </p>
                    </div>
                ) : (
                    <StaffTable
                        staff={filteredStaff}
                        currentUserId={currentUserId}
                        onStatusChange={handleStatusChange}
                        updatingId={updatingId}
                    />
                )}
            </section>

            {/* Invite Modal */}
            <StaffInviteModal
                isOpen={isInviteOpen}
                onClose={() => setIsInviteOpen(false)}
                onSubmit={handleInvite}
            />
        </div>
    );
}