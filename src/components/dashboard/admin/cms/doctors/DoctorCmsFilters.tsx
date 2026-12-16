import { Search, SlidersHorizontal } from "lucide-react";
import { CLINIC_BRANCHES } from "@/data/clinic";

interface DoctorCmsFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    specialty: string;
    onSpecialtyChange: (value: string) => void;
    branchId: string;
    onBranchChange: (value: string) => void;
    visibility: string;
    onVisibilityChange: (value: string) => void;
}

const SPECIALTIES = [
    "All",
    "Preventive",
    "Cosmetic",
    "Implants",
    "Orthodontics",
    "Endodontics",
    "Pediatric",
    "Emergency",
] as const;

export default function DoctorCmsFilters({
    search,
    onSearchChange,
    specialty,
    onSpecialtyChange,
    branchId,
    onBranchChange,
    visibility,
    onVisibilityChange,
}: DoctorCmsFiltersProps) {
    return (
        <div className="flex flex-col gap-3 rounded-2xl border border-border-clinical bg-white p-4 shadow-sm lg:flex-row lg:items-center">
            <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                <input
                    type="search"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by dentist name, email, or license ID..."
                    className="h-11 w-full rounded-xl border border-border-clinical bg-canvas pl-10 pr-4 text-sm text-navy outline-none transition placeholder:text-navy-muted focus:border-teal focus:ring-2 focus:ring-teal/10"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                    <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                    <select
                        value={specialty}
                        onChange={(e) => onSpecialtyChange(e.target.value)}
                        aria-label="Filter by specialty"
                        className="h-11 w-full appearance-none rounded-xl border border-border-clinical bg-canvas pl-9 pr-9 text-sm text-navy outline-none focus:border-teal sm:w-44"
                    >
                        {SPECIALTIES.map((spec) => (
                            <option key={spec} value={spec}>
                                {spec === "All" ? "All Specialties" : spec}
                            </option>
                        ))}
                    </select>
                </div>

                <select
                    value={branchId}
                    onChange={(e) => onBranchChange(e.target.value)}
                    aria-label="Filter by clinic branch"
                    className="h-11 rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none focus:border-teal sm:w-52"
                >
                    <option value="All">All Branches</option>
                    {CLINIC_BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                            {branch.name}
                        </option>
                    ))}
                </select>

                <select
                    value={visibility}
                    onChange={(e) => onVisibilityChange(e.target.value)}
                    aria-label="Filter by public visibility"
                    className="h-11 rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none focus:border-teal sm:w-40"
                >
                    <option value="All">All Visibility</option>
                    <option value="Public">Public</option>
                    <option value="Hidden">Hidden</option>
                </select>
            </div>
        </div>
    );
}
