"use client";

import { Building2, ChevronDown } from "lucide-react";
import type { AvailabilityBranch } from "@/types/doctorAvailability";

interface BranchSelectorProps {
    branches: AvailabilityBranch[];
    selectedBranchId: string;
    onChange: (branchId: string) => void;
}

export default function BranchSelector({
    branches,
    selectedBranchId,
    onChange,
}: BranchSelectorProps) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
                <Building2 size={18} className="text-teal-700" />
                <h2 className="font-semibold text-[#0F2942]">
                    Clinic Branch
                </h2>
            </div>

            {branches.length === 0 ? (
                <p className="text-sm text-gray-500">
                    No active branch assignment found.
                </p>
            ) : (
                <div className="relative">
                    <select
                        value={selectedBranchId}
                        onChange={(event) => onChange(event.target.value)}
                        className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-[#0F2942] outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    >
                        {branches.map((branch) => (
                            <option key={branch.id} value={branch.id}>
                                {branch.name}
                            </option>
                        ))}
                    </select>

                    <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                </div>
            )}
        </div>
    );
}