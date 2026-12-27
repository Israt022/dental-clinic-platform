
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Stethoscope,
    UserCheck,
    Users,
    UserRoundCheck,
    Globe,
    Building2,
    ArrowUpRight,
} from "lucide-react";

import DoctorCmsFilters from "@/components/dashboard/admin/cms/doctors/DoctorCmsFilters";
import DoctorCmsTable, {
    type AdminDoctorRecord,
    type ShiftRuleItem,
} from "@/components/dashboard/admin/cms/doctors/DoctorCmsTable";
import DoctorProfileModal from "@/components/dashboard/admin/cms/doctors/DoctorProfileModal";
import { BranchManagement } from "@/components/dashboard/admin/cms/doctors/BranchManagement";
import toast from "react-hot-toast";
import {
    getCmsBranches,
    getCmsDentists,
    updateCmsDentistProfile,
    updateDentistBranches,
    updateDentistSchedules,
    type CmsDentist,
    type CmsClinicBranch,
} from "@/services/cmsClinic";

import type { ServiceCategory } from "@/types/clinic";

const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

type DoctorSection = "dentists" | "profiles" | "public" | "branches";

const toTime = (minute: number) =>
    `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(
        minute % 60,
    ).padStart(2, "0")}`;

const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
};

function mapDentist(doc: CmsDentist): AdminDoctorRecord {
    const shifts: ShiftRuleItem[] = DAYS.map((dayLabel, weekday) => {
        const schedule = doc.dentistSchedules.find(
            (item) => item.dayOfWeek === weekday,
        );

        const breakItem = schedule?.breaks[0];

        return {
            weekday,
            dayLabel,
            enabled: Boolean(schedule?.isActive),
            startTime: schedule ? toTime(schedule.startMinute) : "09:00",
            endTime: schedule ? toTime(schedule.endMinute) : "18:00",
            breakStart: breakItem ? toTime(breakItem.startMinute) : "13:00",
            breakEnd: breakItem ? toTime(breakItem.endMinute) : "14:00",
        };
    });

    return {
        userId: doc.id,
        name: doc.name,
        email: doc.email ?? "",
        accountActive: doc.isActive,
        profileConfigured: Boolean(
            doc.credentials && doc.licenseNo && doc.bio,
        ),
        slug: doc.id,
        credentials: doc.credentials ?? "",
        specialty: (doc.specialty ?? "Preventive") as ServiceCategory,
        licenseNo: doc.licenseNo ?? "",
        yearsExperience: doc.yearsExperience ?? 0,
        bio: doc.bio ?? "",
        portraitUrl: doc.avatar ?? "",
        languages: doc.languages ?? [],
        branchIds: doc.dentistBranches.map((item) => item.branchId),
        shiftRules: shifts,
        isPublic: doc.isPublic,
    };
}

export default function AdminDoctorsCmsPage() {
    const [doctors, setDoctors] = useState<AdminDoctorRecord[]>([]);
    const [branchCount, setBranchCount] = useState(0);
    const [branches, setBranches] = useState<CmsClinicBranch[]>([]);
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("All");
    const [branchId, setBranchId] = useState("All");
    const [visibility, setVisibility] = useState("All");

    const [activeSection, setActiveSection] =
        useState<DoctorSection>("dentists");

    const [selectedDoctor, setSelectedDoctor] =
        useState<AdminDoctorRecord | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");

    const loadData = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const [branches, dentists] = await Promise.all([
                getCmsBranches(),
                getCmsDentists(),
            ]);

            setBranches(branches);
            setBranchCount(branches.length);
            setDoctors(dentists.map(mapDentist));
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to load data.",
            );
        } finally {
            setLoading(false);
        }
    }, []);
    const handleBranchesChange = useCallback(
        (updatedBranches: CmsClinicBranch[]) => {
            setBranches(updatedBranches);
            setBranchCount(updatedBranches.length);
        },
        [],
    );
    const activeBranches = useMemo(
        () => branches.filter((branch) => branch.isActive),
        [branches],
    );


    useEffect(() => {
        void loadData();
    }, [loadData]);

    const configuredDoctors = useMemo(
        () =>
            doctors.filter(
                (doctor) =>
                    doctor.profileConfigured &&
                    doctor.branchIds.length > 0,
            ),
        [doctors],
    );

    const publicDoctors = useMemo(
        () => doctors.filter((doctor) => doctor.isPublic),
        [doctors],
    );

    const specialtyOptions = useMemo(
        () =>
            Array.from(
                new Set(
                    doctors
                        .map((doc) => doc.specialty?.trim())
                        .filter((val): val is ServiceCategory => Boolean(val)),
                ),
            ).sort((a, b) => a.localeCompare(b)),
        [doctors],
    );

    const filteredDoctors = useMemo(() => {
        const query = search.trim().toLowerCase();

        return doctors.filter(
            (doc) =>
                (!query ||
                    `${doc.name} ${doc.email} ${doc.licenseNo}`
                        .toLowerCase()
                        .includes(query)) &&
                (specialty === "All" || doc.specialty === specialty) &&
                (branchId === "All" || doc.branchIds.includes(branchId)) &&
                (visibility === "All" ||
                    (visibility === "Public" && doc.isPublic) ||
                    (visibility === "Hidden" && !doc.isPublic)),
        );
    }, [doctors, search, specialty, branchId, visibility]);

    const handleSaveProfile = async (updated: AdminDoctorRecord) => {
        try {
            setNotice("");
            setError("");

            const hasInactiveBranch = updated.branchIds.some(
                (id) => !activeBranches.some((branch) => branch.id === id),
            );

            if (hasInactiveBranch) {
                throw new Error(
                    "Inactive branches cannot be assigned to a dentist.",
                );
            }

            // 1. Save professional profile
            await updateCmsDentistProfile(updated.userId, {
                credentials: updated.credentials,
                specialty: updated.specialty,
                licenseNo: updated.licenseNo,
                yearsExperience: updated.yearsExperience,
                bio: updated.bio,
                languages: updated.languages,
                isPublic: updated.isPublic,
            });

            // 2. Save branch assignments
            await updateDentistBranches(
                updated.userId,
                updated.branchIds,
            );

            // 3. Save schedules for each assigned branch
            const schedules = updated.shiftRules.map((shift) => ({
                dayOfWeek: shift.weekday,
                startMinute: toMinutes(shift.startTime),
                endMinute: toMinutes(shift.endTime),
                isActive: shift.enabled,
                breaks:
                    shift.enabled && shift.breakStart && shift.breakEnd
                        ? [{
                            startMinute: toMinutes(shift.breakStart),
                            endMinute: toMinutes(shift.breakEnd),
                            label: "Break",
                        }]
                        : [],
            }));

            for (const id of updated.branchIds) {
                await updateDentistSchedules(
                    updated.userId,
                    id,
                    schedules,
                );
            }

            setDoctors((previous) =>
                previous.map((doctor) =>
                    doctor.userId === updated.userId ? updated : doctor,
                ),
            );

            setIsModalOpen(false);
            setSelectedDoctor(null);
            setNotice("");

            toast.success("Dentist clinical profile saved successfully!");
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Failed to save changes.";

            setError(message);
            toast.error(message);
            throw err;
        }
    };

    const handleTogglePublic = async (userId: string) => {
        const doctor = doctors.find((item) => item.userId === userId);

        if (!doctor) return;

        const nextVisibility = !doctor.isPublic;

        try {
            await updateCmsDentistProfile(userId, {
                isPublic: nextVisibility,
            });

            setDoctors((previous) =>
                previous.map((item) =>
                    item.userId === userId
                        ? { ...item, isPublic: nextVisibility }
                        : item,
                ),
            );

            toast.success(
                nextVisibility
                    ? "Dentist profile published successfully."
                    : "Dentist profile hidden successfully.",
            );
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to update visibility.",
            );
        }
    };

    const statCards = [
        {
            id: "dentists" as const,
            label: "Total Dentists",
            value: doctors.length,
            description: "Existing staff dentist accounts",
            icon: Users,
        },
        {
            id: "profiles" as const,
            label: "Configured Profiles",
            value: configuredDoctors.length,
            description: "Dentists assigned to branches",
            icon: UserRoundCheck,
        },
        {
            id: "public" as const,
            label: "Publicly Visible",
            value: publicDoctors.length,
            description: "Visible dentist profiles",
            icon: Globe,
        },
        {
            id: "branches" as const,
            label: "Total Branches",
            value: branchCount,
            description: "Clinic locations",
            icon: Building2,
        },
    ];

    const openDoctor = (doctor: AdminDoctorRecord) => {
        if (activeBranches.length === 0) {
            setNotice("Create or activate a clinic branch first.");
            setActiveSection("branches");
            return;
        }

        setNotice("");
        setSelectedDoctor(doctor);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-7">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <Stethoscope className="size-5" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-navy">
                            Doctor Management
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Manage dentist profiles, clinic branches and schedules.
                        </p>
                    </div>
                </div>

                <Link
                    href="/admin/staff"
                    className="inline-flex items-center gap-2 rounded-xl border border-border-clinical bg-white px-4 py-3 text-sm font-semibold text-navy transition hover:border-teal hover:text-teal"
                >
                    <UserCheck size={17} />
                    Manage Staff Accounts
                    <ArrowUpRight size={15} />
                </Link>
            </div>

            {/* Feedback */}
            {notice && (
                <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                    {notice}
                    <button onClick={() => setNotice("")}>×</button>
                </div>
            )}

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Statistics */}
            {loading ? (
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                    {statCards.map((item) => (
                        <div
                            key={item.id}
                            className="h-32 animate-pulse rounded-xl border border-border-clinical bg-white"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((item) => {
                        const Icon = item.icon;
                        const active = activeSection === item.id;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                    setActiveSection(item.id);
                                    setNotice("");
                                }}
                                aria-pressed={active}
                                className={`relative rounded-xl border p-5 text-left transition ${active
                                    ? "border-teal bg-teal/5 shadow-sm"
                                    : "border-border-clinical bg-white hover:border-teal/50 hover:shadow-sm"
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-navy-muted">
                                        {item.label}
                                    </p>
                                    <Icon
                                        size={19}
                                        className={
                                            active ? "text-teal" : "text-navy-muted"
                                        }
                                    />
                                </div>

                                <p className="mt-3 text-3xl font-bold text-navy">
                                    {item.value}
                                </p>

                                <p className="mt-1 text-xs text-navy-muted">
                                    {item.description}
                                </p>

                                {active && (
                                    <span className="absolute bottom-0 left-5 right-5 h-0.5 rounded-full bg-teal" />
                                )}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Selected content */}
            <section className="min-h-[380px] rounded-xl border border-border-clinical bg-white p-5 sm:p-6">
                {activeSection === "dentists" && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-lg font-semibold text-navy">
                                Existing Dentist Accounts
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Dentist accounts are created and managed through Staff Management.
                            </p>
                        </div>

                        <DoctorCmsFilters
                            search={search}
                            onSearchChange={setSearch}
                            specialty={specialty}
                            onSpecialtyChange={setSpecialty}
                            branchId={branchId}
                            onBranchChange={setBranchId}
                            visibility={visibility}
                            onVisibilityChange={setVisibility}
                            specialties={specialtyOptions}
                            branches={activeBranches}
                        />

                        {loading ? (
                            <p className="py-10 text-center text-sm text-navy-muted">
                                Loading dentist accounts...
                            </p>
                        ) : (
                            <DoctorCmsTable
                                doctors={filteredDoctors}
                                branches={branches}
                                onEdit={openDoctor}
                                onTogglePublic={handleTogglePublic}
                            />
                        )}
                    </div>
                )}

                {activeSection === "profiles" && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-lg font-semibold text-navy">
                                Configured Dentist Profiles
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Dentists currently assigned to at least one branch.
                            </p>
                        </div>

                        {loading ? (
                            <p className="py-10 text-center text-sm text-navy-muted">
                                Loading profiles...
                            </p>
                        ) : (
                            <DoctorCmsTable
                                doctors={configuredDoctors}
                                branches={branches}
                                onEdit={openDoctor}
                                onTogglePublic={handleTogglePublic}
                            />
                        )}
                    </div>
                )}

                {activeSection === "public" && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-lg font-semibold text-navy">
                                Publicly Visible Dentists
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Dentist profiles published on the public website.
                            </p>
                        </div>

                        {loading ? (
                            <p className="py-10 text-center text-sm text-navy-muted">
                                Loading public dentist profiles...
                            </p>
                        ) : (
                            <DoctorCmsTable
                                doctors={publicDoctors}
                                branches={branches}
                                onEdit={openDoctor}
                                onTogglePublic={handleTogglePublic}
                            />
                        )}
                    </div>
                )}

                {activeSection === "branches" && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-lg font-semibold text-navy">
                                Clinic Branches
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Create and manage clinic locations before dentist assignment.
                            </p>
                        </div>

                        <BranchManagement onBranchesChange={handleBranchesChange} />
                    </div>
                )}
            </section>

            {/* Dentist Profile Modal */}
            <DoctorProfileModal
                key={selectedDoctor?.userId ?? "closed"}
                isOpen={isModalOpen}
                doctor={selectedDoctor}
                allDoctors={doctors}
                branches={activeBranches}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedDoctor(null);
                }}
                onSave={handleSaveProfile}
            />
        </div>
    );
}
