"use client";

import { X } from "lucide-react";

export interface NewMedicineInput {
    name: string;
    genericName: string;
    category: string;
    strength: string;
    dosageForm: string;
    instructions: string;
}

interface Props {
    value: NewMedicineInput;
    saving: boolean;
    onChange: (value: NewMedicineInput) => void;
    onSave: () => void;
    onClose: () => void;
}

export default function MedicineForm({
    value,
    saving,
    onChange,
    onSave,
    onClose,
}: Props) {
    const update = (field: keyof NewMedicineInput, nextValue: string) => {
        onChange({ ...value, [field]: nextValue });
    };

    const inputClass =
        "mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-teal";

    return (
        <div className="mt-3 rounded-xl border border-border-clinical bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-navy">
                    Add New Formulary Medicine
                </h3>
                <button type="button" onClick={onClose} className="text-navy-muted">
                    <X className="size-4" />
                </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <Field
                    label="Medicine Name *"
                    value={value.name}
                    onChange={(v) => update("name", v)}
                />
                <Field
                    label="Generic Name"
                    value={value.genericName}
                    onChange={(v) => update("genericName", v)}
                />

                <label className="block text-xs font-medium text-navy-muted">
                    Category
                    <select
                        value={value.category}
                        onChange={(e) => update("category", e.target.value)}
                        className={inputClass}
                    >
                        {["Analgesic", "Antibiotic", "Mouthwash", "Antiseptic", "Other"].map(
                            (category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ),
                        )}
                    </select>
                </label>

                <Field
                    label="Strength"
                    value={value.strength}
                    onChange={(v) => update("strength", v)}
                    placeholder="e.g. 500mg"
                />
                <Field
                    label="Dosage Form"
                    value={value.dosageForm}
                    onChange={(v) => update("dosageForm", v)}
                    placeholder="e.g. Tablet"
                />
                <Field
                    label="Default Instructions"
                    value={value.instructions}
                    onChange={(v) => update("instructions", v)}
                />
            </div>

            <button
                type="button"
                onClick={onSave}
                disabled={saving}
                className="mt-4 rounded-xl bg-teal px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50"
            >
                {saving ? "Saving..." : "Save Medicine"}
            </button>
        </div>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-teal"
            />
        </label>
    );
}