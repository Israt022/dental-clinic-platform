import {
    Mail,
    Phone,
    CalendarDays,
    UserRound,
    ShieldCheck,
    ShieldX,
} from "lucide-react";

import type { StaffMember } from "@/services/staff";

interface StaffTableProps {
    staff: StaffMember[];
    currentUserId: string | null;
    onStatusChange: (id: string, isActive: boolean) => void;
    updatingId?: string | null;
}

export default function StaffTable({
    staff,
    currentUserId,
    onStatusChange,
    updatingId,
}: StaffTableProps) {
    if (staff.length === 0) {
        return (
            <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                <UserRound className="mx-auto size-10 text-navy-muted" />
                <h3 className="mt-4 font-semibold text-navy">
                    No staff members found
                </h3>
                <p className="mt-1 text-sm text-navy-muted">
                    Try changing your search or filter.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                    <thead className="bg-ice/70">
                        <tr className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                            <th className="px-6 py-4">Staff Member</th>
                            <th className="px-6 py-4">Contact</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Joined</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-border-clinical">
                        {staff.map((member) => {
                            const isProtected =
                                member.id === currentUserId ||
                                member.role === "ClinicAdmin";

                            const isUpdating = updatingId === member.id;

                            return (
                                <tr
                                    key={member.id}
                                    className="transition-colors hover:bg-ice/30"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal/10 text-sm font-semibold text-teal">
                                                {member.name.charAt(0).toUpperCase()}
                                            </div>

                                            <div>
                                                <p className="font-semibold text-navy">
                                                    {member.name}
                                                </p>
                                                <p className="text-xs text-navy-muted">
                                                    {member.id === currentUserId ? "You" : "Staff Member"}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="space-y-1.5 text-sm text-navy-muted">
                                            <p className="flex items-center gap-2">
                                                <Mail className="size-3.5" />
                                                {member.email}
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <Phone className="size-3.5" />
                                                {member.phone || "Not provided"}
                                            </p>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="inline-flex rounded-full bg-ice px-3 py-1 text-xs font-medium text-navy">
                                            {member.role}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <p className="flex items-center gap-2 text-sm text-navy-muted">
                                            <CalendarDays className="size-4" />
                                            {new Date(member.createdAt).toLocaleDateString("en-GB", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${member.isActive
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-rose-50 text-rose-700"
                                            }`}>
                                            {member.isActive ? (
                                                <ShieldCheck className="size-3.5" />
                                            ) : (
                                                <ShieldX className="size-3.5" />
                                            )}
                                            {member.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <button
                                            type="button"
                                            disabled={isProtected || isUpdating}
                                            onClick={() => onStatusChange(member.id, !member.isActive)}
                                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${member.isActive
                                                    ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                                                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                }`}
                                            title={isProtected ? "This account cannot be changed" : undefined}
                                        >
                                            {isUpdating
                                                ? "Updating..."
                                                : member.isActive
                                                    ? "Deactivate"
                                                    : "Activate"}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-border-clinical px-6 py-3">
                <p className="text-xs text-navy-muted">
                    Showing {staff.length} staff member{staff.length !== 1 ? "s" : ""}
                </p>
            </div>
        </div>
    );
}