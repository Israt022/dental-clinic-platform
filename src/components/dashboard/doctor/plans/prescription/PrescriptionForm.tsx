"use client";

import { FilePlus2, Trash2, X } from "lucide-react";
import type {
    PrescriptionItemInput,
} from "@/types/doctorPlans";
import type { Medicine } from "@/types/doctorPlans";
import MedicineSearch from "./MedicineSearch";
import MedicineForm, { type NewMedicineInput } from "./MedicineForm";

interface Props {
    title: string;
    diagnosis: string;
    notes: string;
    query: string;
    medicines: Medicine[];
    items: PrescriptionItemInput[];
    searching: boolean;
    saving: boolean;
    editing: boolean;
    showMedicineForm: boolean;
    newMedicine: NewMedicineInput;
    medicineSaving: boolean;
    onTitleChange: (value: string) => void;
    onDiagnosisChange: (value: string) => void;
    onNotesChange: (value: string) => void;
    onQueryChange: (value: string) => void;
    onSearch: () => void;
    onAddCustom: () => void;
    onSelectMedicine: (medicine: Medicine) => void;
    onToggleMedicineForm: () => void;
    onNewMedicineChange: (value: NewMedicineInput) => void;
    onSaveMedicine: () => void;
    onCloseMedicineForm: () => void;
    onItemChange: (
        index: number,
        field: keyof PrescriptionItemInput,
        value: string,
    ) => void;
    onRemoveItem: (index: number) => void;
    onSave: () => void;
    onCancelEdit: () => void;
}

export default function PrescriptionForm({
    title,
    diagnosis,
    notes,
    query,
    medicines,
    items,
    searching,
    saving,
    editing,
    showMedicineForm,
    newMedicine,
    medicineSaving,
    onTitleChange,
    onDiagnosisChange,
    onNotesChange,
    onQueryChange,
    onSearch,
    onAddCustom,
    onSelectMedicine,
    onToggleMedicineForm,
    onNewMedicineChange,
    onSaveMedicine,
    onCloseMedicineForm,
    onItemChange,
    onRemoveItem,
    onSave,
    onCancelEdit,
}: Props) {
    return (
        <section
            id="prescription-form"
            className="scroll-mt-6 rounded-2xl border border-border-clinical bg-white p-5"
        >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-navy">
                        {editing ? "Edit Prescription Draft" : "Digital Prescription Writer"}
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Create a prescription using the dental formulary or a custom medicine.
                    </p>
                </div>

                {editing && (
                    <button
                        type="button"
                        onClick={onCancelEdit}
                        className="flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy"
                    >
                        <X className="size-4" />
                        Cancel edit
                    </button>
                )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field
                    label="Prescription Title *"
                    value={title}
                    onChange={onTitleChange}
                    placeholder="e.g. Post Extraction Medication"
                />
                <Field
                    label="Diagnosis"
                    value={diagnosis}
                    onChange={onDiagnosisChange}
                    placeholder="Diagnosis"
                />
            </div>

            <div className="mt-5">
                <MedicineSearch
                    query={query}
                    medicines={medicines}
                    searching={searching}
                    onQueryChange={onQueryChange}
                    onSearch={onSearch}
                    onAddCustom={onAddCustom}
                    onSelectMedicine={onSelectMedicine}
                    onAddToFormulary={onToggleMedicineForm}
                />

                {showMedicineForm && (
                    <MedicineForm
                        value={newMedicine}
                        saving={medicineSaving}
                        onChange={onNewMedicineChange}
                        onSave={onSaveMedicine}
                        onClose={onCloseMedicineForm}
                    />
                )}
            </div>

            <div className="mt-5 space-y-3">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-border-clinical p-4"
                    >
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <div className="min-w-0 flex-1">
                                <Field
                                    label={`Medicine ${index + 1} *`}
                                    value={item.medicineName}
                                    onChange={(value) =>
                                        onItemChange(index, "medicineName", value)
                                    }
                                />
                            </div>

                            <button
                                type="button"
                                onClick={() => onRemoveItem(index)}
                                className="mt-5 text-rose-600"
                                aria-label="Remove medicine"
                            >
                                <Trash2 className="size-4" />
                            </button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            <Field
                                label="Strength"
                                value={item.strength ?? ""}
                                onChange={(v) => onItemChange(index, "strength", v)}
                                placeholder="e.g. 500mg"
                            />
                            <Field
                                label="Dosage *"
                                value={item.dosage}
                                onChange={(v) => onItemChange(index, "dosage", v)}
                                placeholder="e.g. 1 tablet"
                            />
                            <Field
                                label="Frequency *"
                                value={item.frequency}
                                onChange={(v) => onItemChange(index, "frequency", v)}
                                placeholder="e.g. 1+0+1"
                            />
                            <Field
                                label="Duration *"
                                value={item.duration}
                                onChange={(v) => onItemChange(index, "duration", v)}
                                placeholder="e.g. 5 days"
                            />
                            <Field
                                label="Quantity"
                                value={item.quantity ?? ""}
                                onChange={(v) => onItemChange(index, "quantity", v)}
                            />
                            <Field
                                label="Instructions"
                                value={item.instructions ?? ""}
                                onChange={(v) => onItemChange(index, "instructions", v)}
                                placeholder="After meal..."
                            />
                        </div>
                    </div>
                ))}

                {!items.length && (
                    <p className="rounded-xl bg-slate-50 p-5 text-center text-xs text-navy-muted">
                        Search or add a custom medicine to begin.
                    </p>
                )}
            </div>

            <label className="mt-4 block text-xs font-medium text-navy-muted">
                Additional Notes
                <textarea
                    value={notes}
                    onChange={(event) => onNotesChange(event.target.value)}
                    rows={3}
                    className="mt-1.5 w-full rounded-xl border border-border-clinical px-3 py-2.5 text-sm outline-none focus:border-teal"
                />
            </label>

            <button
                type="button"
                onClick={onSave}
                disabled={saving}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-xs font-bold text-white disabled:opacity-50"
            >
                <FilePlus2 className="size-4" />
                {saving
                    ? "Saving..."
                    : editing
                        ? "Update Prescription Draft"
                        : "Save Prescription Draft"}
            </button>
        </section>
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
                className="mt-1.5 w-full rounded-lg border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal"
            />
        </label>
    );
}