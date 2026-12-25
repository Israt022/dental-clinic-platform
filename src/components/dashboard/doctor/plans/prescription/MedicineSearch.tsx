"use client";

import { Plus, Search } from "lucide-react";
import type { Medicine } from "@/types/doctorPlans";

interface Props {
    query: string;
    medicines: Medicine[];
    searching: boolean;
    onQueryChange: (value: string) => void;
    onSearch: () => void;
    onAddCustom: () => void;
    onSelectMedicine: (medicine: Medicine) => void;
    onAddToFormulary: () => void;
}

export default function MedicineSearch({
    query,
    medicines,
    searching,
    onQueryChange,
    onSearch,
    onAddCustom,
    onSelectMedicine,
    onAddToFormulary,
}: Props) {
    return (
        <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy-muted">
                Search Dental Formulary
            </label>

            <div className="flex flex-col gap-2 sm:flex-row">
                <input
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            onSearch();
                        }
                    }}
                    placeholder="Medicine name or generic name..."
                    className="min-w-0 flex-1 rounded-xl border border-border-clinical px-3 py-2.5 text-sm outline-none focus:border-teal"
                />

                <button
                    type="button"
                    onClick={onSearch}
                    disabled={searching || !query.trim()}
                    className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
                >
                    <Search className="size-4" />
                    {searching ? "Searching..." : "Search"}
                </button>

                <button
                    type="button"
                    onClick={onAddCustom}
                    disabled={!query.trim()}
                    className="flex items-center justify-center gap-2 rounded-xl border border-teal px-4 py-2.5 text-xs font-semibold text-teal disabled:opacity-50"
                >
                    <Plus className="size-4" />
                    Use Custom
                </button>

                <button
                    type="button"
                    onClick={onAddToFormulary}
                    className="flex items-center justify-center gap-2 rounded-xl border border-border-clinical px-4 py-2.5 text-xs font-semibold text-navy"
                >
                    <Plus className="size-4" />
                    Add to Formulary
                </button>
            </div>

            {medicines.length > 0 && (
                <div className="mt-2 divide-y divide-border-clinical rounded-xl border border-border-clinical">
                    {medicines.map((medicine) => (
                        <button
                            key={medicine.id}
                            type="button"
                            onClick={() => onSelectMedicine(medicine)}
                            className="flex w-full items-center justify-between gap-3 p-3 text-left hover:bg-teal/5"
                        >
                            <span>
                                <span className="block text-sm font-semibold text-navy">
                                    {medicine.name}
                                </span>
                                <span className="text-xs text-navy-muted">
                                    {[
                                        medicine.genericName,
                                        medicine.strength,
                                        medicine.dosageForm,
                                    ].filter(Boolean).join(" · ")}
                                </span>
                            </span>
                            <Plus className="size-4 shrink-0 text-teal" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}