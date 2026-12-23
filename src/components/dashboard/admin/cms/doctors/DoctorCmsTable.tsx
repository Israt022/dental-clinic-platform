
"use client";

import { useEffect, useState } from "react";
import {
    BadgeCheck,
    Building2,
    ChevronLeft,
    ChevronRight,
    Clock,
    Edit3,
    Eye,
    EyeOff,
    Stethoscope,
} from "lucide-react";
import type { ServiceCategory } from "@/types/clinic";
import type { CmsClinicBranch } from "@/services/cmsClinic";

export interface ShiftRuleItem {
    weekday: number;
    dayLabel: string;
    enabled: boolean;
    startTime: string;
    endTime: string;
    breakStart: string;
    breakEnd: string;
}

export interface AdminDoctorRecord {
    userId: string;
    name: string;
    email: string;
    accountActive: boolean;
    profileConfigured: boolean;
    slug: string;
    credentials: string;
    specialty: ServiceCategory;
    licenseNo: string;
    yearsExperience: number;
    bio: string;
    portraitUrl: string;
    languages: string[];
    branchIds: string[];
    shiftRules: ShiftRuleItem[];
    isPublic: boolean;
}

interface DoctorCmsTableProps {
    doctors: AdminDoctorRecord[];
    branches: CmsClinicBranch[];
    onEdit: (doctor: AdminDoctorRecord) => void;
    onTogglePublic: (userId: string) => void;
}

const PAGE_SIZE = 5;

export default function DoctorCmsTable({
    doctors,
    branches,
    onEdit,
    onTogglePublic,
}: DoctorCmsTableProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(doctors.length / PAGE_SIZE);
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const paginatedDoctors = doctors.slice(
        startIndex,
        startIndex + PAGE_SIZE,
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [doctors]);

    useEffect(() => {
        if (currentPage > Math.max(totalPages, 1)) {
            setCurrentPage(Math.max(totalPages, 1));
        }
    }, [currentPage, totalPages]);

    if (doctors.length === 0) {
        return (
            <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                <Stethoscope className="mx-auto size-10 text-navy-muted" />
                <h3 className="mt-4 font-semibold text-navy">
                    No dentist profiles match your filters
                </h3>
                <p className="mt-1 text-sm text-navy-muted">
                    Adjust your search or filters, or select an unconfigured
                    Dentist account.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] text-left">
                    <thead className="bg-ice/70">
                        <tr className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                            <th className="px-6 py-4">Linked Dentist Account</th>
                            <th className="px-6 py-4">Clinical Profile</th>
                            <th className="px-6 py-4">Assigned Branches</th>
                            <th className="px-6 py-4">Default Shift Rules</th>
                            <th className="px-6 py-4">Public Visibility</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-border-clinical">
                        {paginatedDoctors.map((doc) => {
                            const activeShifts = doc.shiftRules.filter(
                                (shift) => shift.enabled,
                            );

                            const branchNames = doc.branchIds.map(
                                (id) =>
                                    branches.find((branch) => branch.id === id)
                                        ?.name ?? id,
                            );

                            return (
                                <tr
                                    key={doc.userId}
                                    className="transition-colors hover:bg-ice/30"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal/10 text-sm font-bold text-teal">
                                                {doc.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-navy">
                                                    {doc.name}
                                                </p>
                                                <p className="text-xs text-navy-muted">
                                                    {doc.email}
                                                </p>
                                                <span
                                                    className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${doc.accountActive
                                                            ? "bg-emerald-50 text-emerald-700"
                                                            : "bg-rose-50 text-rose-700"
                                                        }`}
                                                >
                                                    Staff Account:{" "}
                                                    {doc.accountActive
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-xs">
                                        {doc.profileConfigured ? (
                                            <div className="space-y-1">
                                                <span className="inline-flex rounded-full bg-mint px-2.5 py-0.5 font-semibold text-teal">
                                                    {doc.specialty}
                                                </span>
                                                <p className="font-medium text-navy">
                                                    {doc.credentials}
                                                </p>
                                                <p className="flex items-center gap-1 text-navy-muted tabular-nums">
                                                    <BadgeCheck className="size-3.5 text-teal" />
                                                    {doc.licenseNo} •{" "}
                                                    {doc.languages.join(", ")}
                                                </p>
                                            </div>
                                        ) : (
                                            <span className="inline-flex rounded-full bg-amber/10 px-2.5 py-1 font-semibold text-amber">
                                                Profile Pending Setup
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-xs">
                                        {branchNames.length > 0 ? (
                                            <div className="flex flex-wrap gap-1.5">
                                                {branchNames.map((name) => (
                                                    <span
                                                        key={name}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-border-clinical bg-ice px-2.5 py-1 font-medium text-navy"
                                                    >
                                                        <Building2 className="size-3 text-teal" />
                                                        {name}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="text-navy-muted">
                                                Unassigned
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-xs text-navy-muted tabular-nums">
                                        {activeShifts.length > 0 ? (
                                            <div>
                                                <p className="flex items-center gap-1 font-semibold text-navy">
                                                    <Clock className="size-3.5 text-teal" />
                                                    {activeShifts.length} days / week
                                                </p>
                                                <p className="mt-0.5">
                                                    {activeShifts[0].startTime} –{" "}
                                                    {activeShifts[0].endTime}
                                                </p>
                                                <p className="text-[11px] text-navy-muted/80">
                                                    Break: {activeShifts[0].breakStart}–
                                                    {activeShifts[0].breakEnd}
                                                </p>
                                            </div>
                                        ) : (
                                            <span>No shifts configured</span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4">
                                        <button
                                            type="button"
                                            disabled={!doc.profileConfigured}
                                            onClick={() => onTogglePublic(doc.userId)}
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-45 ${doc.isPublic
                                                    ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                    : "bg-ice text-navy-muted hover:bg-border-clinical/40"
                                                }`}
                                        >
                                            {doc.isPublic ? (
                                                <Eye className="size-3.5" />
                                            ) : (
                                                <EyeOff className="size-3.5" />
                                            )}
                                            {doc.isPublic ? "Public" : "Hidden"}
                                        </button>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <button
                                            type="button"
                                            onClick={() => onEdit(doc)}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                                        >
                                            <Edit3 className="size-3.5" />
                                            {doc.profileConfigured
                                                ? "Edit Profile"
                                                : "Configure"}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-border-clinical px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-navy-muted">
                    Showing{" "}
                    <span className="font-semibold text-navy">
                        {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, doctors.length)}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-navy">
                        {doctors.length}
                    </span>{" "}
                    Dentist accounts
                </p>

                {totalPages > 1 && (
                    <div className="flex items-center justify-end gap-2">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) => Math.max(1, page - 1))
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft size={15} />
                            Previous
                        </button>

                        <span className="min-w-20 text-center text-xs font-medium text-navy-muted">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() =>
                                setCurrentPage((page) =>
                                    Math.min(totalPages, page + 1),
                                )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <ChevronRight size={15} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
