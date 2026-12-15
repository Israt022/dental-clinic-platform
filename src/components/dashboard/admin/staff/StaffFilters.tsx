import { Search, SlidersHorizontal } from "lucide-react";

interface StaffFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    role: string;
    onRoleChange: (value: string) => void;
    status: string;
    onStatusChange: (value: string) => void;
}

export default function StaffFilters({
    search,
    onSearchChange,
    role,
    onRoleChange,
    status,
    onStatusChange,
}: StaffFiltersProps) {
    return (
        <div className="flex flex-col gap-3 rounded-2xl border border-border-clinical bg-white p-4 shadow-sm lg:flex-row lg:items-center">
            <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />

                <input
                    type="search"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search by name, email or phone..."
                    className="h-11 w-full rounded-xl border border-border-clinical bg-canvas pl-10 pr-4 text-sm text-navy outline-none transition placeholder:text-navy-muted focus:border-teal focus:ring-2 focus:ring-teal/10"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                    <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />

                    <select
                        value={role}
                        onChange={(event) => onRoleChange(event.target.value)}
                        className="h-11 w-full appearance-none rounded-xl border border-border-clinical bg-canvas pl-9 pr-9 text-sm text-navy outline-none focus:border-teal sm:w-44"
                    >
                        <option value="All">All Roles</option>
                        <option value="Dentist">Dentist</option>
                        <option value="Receptionist">Receptionist</option>
                        <option value="ClinicAdmin">Clinic Admin</option>
                    </select>
                </div>

                <select
                    value={status}
                    onChange={(event) => onStatusChange(event.target.value)}
                    className="h-11 rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none focus:border-teal sm:w-40"
                >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>
        </div>
    );
}