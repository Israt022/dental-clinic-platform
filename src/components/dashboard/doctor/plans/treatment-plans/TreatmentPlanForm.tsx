
"use client";

import { Plus, Trash2, X } from "lucide-react";

import type {
    TreatmentPlanItemInput,
    TreatmentService,
} from "@/types/doctorPlans";

interface Props {
    patientName: string;
    services: TreatmentService[];
    items: TreatmentPlanItemInput[];
    title: string;
    diagnosis: string;
    notes: string;
    total: number;
    editing: boolean;
    saving: boolean;
    onTitleChange: (value: string) => void;
    onDiagnosisChange: (value: string) => void;
    onNotesChange: (value: string) => void;
    onAddItem: () => void;
    onRemoveItem: (index: number) => void;
    onUpdateItem: (
        index: number,
        field: keyof TreatmentPlanItemInput,
        value: string | number | null,
    ) => void;
    onCancelEdit: () => void;
    onSave: () => void;
}

export default function TreatmentPlanForm({
    patientName,
    services,
    items,
    title,
    diagnosis,
    notes,
    total,
    editing,
    saving,
    onTitleChange,
    onDiagnosisChange,
    onNotesChange,
    onAddItem,
    onRemoveItem,
    onUpdateItem,
    onCancelEdit,
    onSave,
}: Props) {
    return (
        <section
            id="treatment-plan-form"
            className="scroll-mt-6 rounded-2xl border border-border-clinical bg-white p-5"
        >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-navy">
                        {editing ? "Edit Treatment Plan" : "Create Treatment Plan"}
                    </h2>

                    <p className="mt-1 text-xs text-navy-muted">
                        {patientName} · Add procedures, tooth details and visit sequence.
                    </p>
                </div>

                <div className="flex gap-2">
                    {editing && (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy"
                        >
                            <X className="size-4" />
                            Cancel
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={onAddItem}
                        className="flex items-center gap-1.5 rounded-lg bg-teal/10 px-3 py-2 text-xs font-semibold text-teal"
                    >
                        <Plus className="size-4" />
                        Add Procedure
                    </button>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field
                    label="Plan Title"
                    value={title}
                    onChange={onTitleChange}
                    placeholder="e.g. Full Mouth Treatment"
                />

                <Field
                    label="Diagnosis"
                    value={diagnosis}
                    onChange={onDiagnosisChange}
                    placeholder="Diagnosis"
                />
            </div>

            <div className="mt-5 space-y-3">
                {items.map((item, index) => (
                    <div
                        key={`procedure-${index}`}
                        className="rounded-xl border border-border-clinical p-4"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <p className="text-xs font-bold text-navy">
                                Procedure {index + 1}
                            </p>

                            <button
                                type="button"
                                onClick={() => onRemoveItem(index)}
                                className="text-rose-600"
                                aria-label={`Remove procedure ${index + 1}`}
                            >
                                <Trash2 className="size-4" />
                            </button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            <label className="text-xs font-medium text-navy-muted">
                                CMS Clinic Service

                                <select
                                    value={item.serviceId ?? ""}
                                    onChange={(event) =>
                                        onUpdateItem(index, "serviceId", event.target.value)
                                    }
                                    className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-navy"
                                >
                                    <option value="">Select service</option>

                                    {services.map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.name} —{" "}
                                            {Number(service.basePrice ?? 0).toLocaleString()}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <ReadOnlyField
                                label="Procedure"
                                value={item.procedureName ?? ""}
                            />

                            <ReadOnlyField
                                label="CMS Price"
                                value={Number(item.price ?? 0).toLocaleString()}
                            />

                            <Field
                                label="Tooth Number (FDI)"
                                type="number"
                                value={
                                    item.toothNumber == null
                                        ? ""
                                        : String(item.toothNumber)
                                }
                                onChange={(value) =>
                                    onUpdateItem(
                                        index,
                                        "toothNumber",
                                        value === "" ? null : Number(value),
                                    )
                                }
                                placeholder="Optional"
                            />

                            <label className="text-xs font-medium text-navy-muted">
                                Tooth Surface

                                <select
                                    value={item.surface ?? ""}
                                    onChange={(event) =>
                                        onUpdateItem(
                                            index,
                                            "surface",
                                            event.target.value || null,
                                        )
                                    }
                                    className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-navy"
                                >
                                    <option value="">Not applicable</option>
                                    {["Mesial", "Distal", "Occlusal", "Buccal", "Lingual"].map(
                                        (surface) => (
                                            <option key={surface} value={surface}>
                                                {surface}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </label>

                            <Field
                                label="Visit Number (1–3)"
                                type="number"
                                value={String(item.visitNumber ?? 1)}
                                onChange={(value) =>
                                    onUpdateItem(
                                        index,
                                        "visitNumber",
                                        Math.min(3, Math.max(1, Number(value) || 1)),
                                    )
                                }
                            />
                        </div>

                        <div className="mt-3">
                            <Field
                                label="Procedure Notes"
                                value={item.notes ?? ""}
                                onChange={(value) =>
                                    onUpdateItem(index, "notes", value)
                                }
                                placeholder="Optional clinical notes"
                            />
                        </div>
                    </div>
                ))}

                {items.length === 0 && (
                    <p className="rounded-xl bg-slate-50 p-6 text-center text-xs text-navy-muted">
                        Add a procedure to start the treatment plan.
                    </p>
                )}
            </div>

            <label className="mt-4 block text-xs font-medium text-navy-muted">
                Clinical Notes

                <textarea
                    value={notes}
                    onChange={(event) => onNotesChange(event.target.value)}
                    rows={3}
                    className="mt-1.5 w-full rounded-xl border border-border-clinical px-3 py-2.5 text-sm outline-none focus:border-teal"
                />
            </label>

            <div className="mt-5 flex flex-col justify-between gap-3 border-t border-border-clinical pt-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs text-navy-muted">Estimated CMS total</p>
                    <p className="text-xl font-bold text-navy">
                        {total.toLocaleString()}
                    </p>
                    <p className="text-xs text-navy-muted">
                        Deposit is calculated by the backend.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onSave}
                    disabled={saving}
                    className="rounded-xl bg-teal px-5 py-3 text-xs font-bold text-white disabled:opacity-50"
                >
                    {saving
                        ? "Saving..."
                        : editing
                            ? "Update Draft"
                            : "Save Treatment Plan Draft"}
                </button>
            </div>
        </section>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: string;
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <input
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="mt-1.5 w-full rounded-lg border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal"
            />
        </label>
    );
}

function ReadOnlyField({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <input
                value={value}
                readOnly
                className="mt-1.5 w-full cursor-not-allowed rounded-lg border border-border-clinical bg-slate-50 px-3 py-2.5 text-sm text-navy"
            />
        </label>
    );
}
