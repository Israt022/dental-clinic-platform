"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Stethoscope, UserCheck } from "lucide-react";
import DoctorCmsFilters from "@/components/dashboard/admin/cms/doctors/DoctorCmsFilters";
import DoctorCmsStats from "@/components/dashboard/admin/cms/doctors/DoctorCmsStats";
import DoctorCmsTable, {
    type AdminDoctorRecord,
    type ShiftRuleItem,
} from "@/components/dashboard/admin/cms/doctors/DoctorCmsTable";
import DoctorProfileModal from "@/components/dashboard/admin/cms/doctors/DoctorProfileModal";
import { CLINIC_BRANCHES } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";

function buildDefaultShifts(enableAllWeekdays: boolean): ShiftRuleItem[] {
    const days = [
        { weekday: 1, dayLabel: "Monday" },
        { weekday: 2, dayLabel: "Tuesday" },
        { weekday: 3, dayLabel: "Wednesday" },
        { weekday: 4, dayLabel: "Thursday" },
        { weekday: 5, dayLabel: "Friday" },
        { weekday: 6, dayLabel: "Saturday" },
        { weekday: 0, dayLabel: "Sunday" },
    ];

    return days.map((d) => ({
        weekday: d.weekday,
        dayLabel: d.dayLabel,
        enabled: enableAllWeekdays ? d.weekday !== 0 : d.weekday >= 1 && d.weekday <= 4,
        startTime: "09:00",
        endTime: "18:00",
        breakStart: "13:00",
        breakEnd: "14:00",
    }));
}

const INITIAL_DOCTORS: AdminDoctorRecord[] = [
    ...DOCTORS.map((doc, idx) => ({
        userId: `demo-dentist-${idx + 1}`,
        name: doc.name,
        email: `${doc.slug}@demo-clinic.example`,
        accountActive: true,
        profileConfigured: true,
        slug: doc.slug,
        credentials: doc.credentials,
        specialty: doc.specialty,
        licenseNo: doc.demoLicenseId,
        yearsExperience: doc.yearsExperience,
        bio: doc.bio,
        portraitUrl: `/images/doctors/doctor-${idx + 1}.jpg`,
        languages: doc.languages,
        branchIds: [doc.branchId],
        shiftRules: buildDefaultShifts(idx % 2 === 0),
        isPublic: true,
    })),
    {
        userId: "demo-dentist-5",
        name: "Dr. Samira Chowdhury (Pending Setup)",
        email: "dr-samira-chowdhury@demo-clinic.example",
        accountActive: true,
        profileConfigured: false,
        slug: "dr-samira-chowdhury",
        credentials: "",
        specialty: "Pediatric",
        licenseNo: "",
        yearsExperience: 4,
        bio: "",
        portraitUrl: "/images/doctors/doctor-4.jpg",
        languages: ["English", "Bengali"],
        branchIds: [],
        shiftRules: buildDefaultShifts(false),
        isPublic: false,
    },
];

export default function AdminDoctorsCmsPage() {
    const [doctors, setDoctors] =
        useState<AdminDoctorRecord[]>(INITIAL_DOCTORS);
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("All");
    const [branchId, setBranchId] = useState("All");
    const [visibility, setVisibility] = useState("All");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] =
        useState<AdminDoctorRecord | null>(null);
    const [notice, setNotice] = useState("");

    const filteredDoctors = useMemo(() => {
        const query = search.trim().toLowerCase();

        return doctors.filter((doc) => {
            const matchesSearch =
                !query ||
                doc.name.toLowerCase().includes(query) ||
                doc.email.toLowerCase().includes(query) ||
                doc.licenseNo.toLowerCase().includes(query);

            const matchesSpecialty =
                specialty === "All" || doc.specialty === specialty;

            const matchesBranch =
                branchId === "All" || doc.branchIds.includes(branchId);

            const matchesVisibility =
                visibility === "All" ||
                (visibility === "Public" && doc.isPublic) ||
                (visibility === "Hidden" && !doc.isPublic);

            return (
                matchesSearch &&
                matchesSpecialty &&
                matchesBranch &&
                matchesVisibility
            );
        });
    }, [doctors, search, specialty, branchId, visibility]);

    const stats = useMemo(
        () => ({
            totalDentists: doctors.length,
            configuredProfiles: doctors.filter((d) => d.profileConfigured)
                .length,
            publiclyVisible: doctors.filter((d) => d.isPublic).length,
            totalBranches: CLINIC_BRANCHES.length,
        }),
        [doctors],
    );

    const handleSaveProfile = (updated: AdminDoctorRecord) => {
        setDoctors((prev) =>
            prev.map((d) => (d.userId === updated.userId ? updated : d)),
        );
        setNotice(
            `Saved clinical profile, branches, and shift rules for ${updated.name} (Mock UI).`,
        );
    };

    const handleTogglePublic = (userId: string) => {
        setDoctors((prev) =>
            prev.map((d) =>
                d.userId === userId ? { ...d, isPublic: !d.isPublic } : d,
            ),
        );
    };

    return (
        <div className="space-y-7">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <Stethoscope className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Doctor Management
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Configure clinical profiles, branch assignments,
                            shift rules, and public visibility for existing
                            Dentist accounts.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Link
                        href="/admin/staff"
                        className="inline-flex h-11 items-center justify-center rounded-xl border border-border-clinical bg-white px-4 text-sm font-semibold text-navy transition hover:bg-ice"
                    >
                        Manage Staff Accounts
                    </Link>

                    <button
                        type="button"
                        onClick={() => {
                            setSelectedDoctor(null);
                            setIsModalOpen(true);
                        }}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-hover"
                    >
                        <UserCheck className="size-4" />
                        Configure Dentist Profile
                    </button>
                </div>
            </div>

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

            {/* Stats */}
            <DoctorCmsStats
                totalDentists={stats.totalDentists}
                configuredProfiles={stats.configuredProfiles}
                publiclyVisible={stats.publiclyVisible}
                totalBranches={stats.totalBranches}
            />

            {/* Filters & Table */}
            <section className="space-y-4">
                <DoctorCmsFilters
                    search={search}
                    onSearchChange={setSearch}
                    specialty={specialty}
                    onSpecialtyChange={setSpecialty}
                    branchId={branchId}
                    onBranchChange={setBranchId}
                    visibility={visibility}
                    onVisibilityChange={setVisibility}
                />

                <DoctorCmsTable
                    doctors={filteredDoctors}
                    onEdit={(doc) => {
                        setSelectedDoctor(doc);
                        setIsModalOpen(true);
                    }}
                    onTogglePublic={handleTogglePublic}
                />
            </section>

            <DoctorProfileModal
                key={
                    selectedDoctor?.userId ??
                    (isModalOpen ? "select-existing" : "closed")
                }
                isOpen={isModalOpen}
                doctor={selectedDoctor}
                allDoctors={doctors}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveProfile}
            />
        </div>
    );
}
