"use client";

import { Plus, X } from "lucide-react";
import type {
    DoctorPatient,
    TreatmentPlan,
} from "@/types/doctorPlans";
import { getPlanItems } from "./postOp.utils";

interface Props {
    patient: DoctorPatient;
    plans: TreatmentPlan[];
    planId: string;
    planItemId: string;
    title: string;
    procedure: string;
    content: string;
    editing: boolean;
    saving: boolean;
    onPlanChange: (value: string) => void;
    onPlanItemChange: (value: string) => void;
    onTitleChange: (value: string) => void;
    onProcedureChange: (value: string) => void;
    onContentChange: (value: string) => void;
    onSave: () => void;
    onCancel: () => void;
}

export default function PostOpInstructionForm({
    patient,
    plans,
    planId,
    planItemId,
    title,
    procedure,
    content,
    editing,
    saving,
    onPlanChange,
    onPlanItemChange,
    onTitleChange,
    onProcedureChange,
    onContentChange,
    onSave,
    onCancel,
}: Props) {
    const selectedPlan = plans.find((plan) => plan.id === planId);
    const planItems = getPlanItems(selectedPlan);

    return (
        <section
            id="post-op-form"
            className="scroll-mt-6 rounded-2xl border border-border-clinical bg-white p-5"
        >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-navy">
                        {editing
                            ? "Edit Post-Op Instruction"
                            : "Create Patient Instruction"}
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Patient: {patient.name} · Link the instruction to a treatment plan and procedure.
                    </p>
                </div>

                {editing && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy"
                    >
                        <X className="size-4" />
                        Cancel edit
                    </button>
                )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-navy-muted">
                    Treatment Plan
                    <select
                        value={planId}
                        onChange={(event) => onPlanChange(event.target.value)}
                        disabled={editing}
                        className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-sm text-navy disabled:bg-slate-50"
                    >
                        <option value="">Select treatment plan</option>
                        {plans.map((plan) => (
                            <option key={plan.id} value={plan.id}>
                                {plan.title} · {plan.status}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="block text-xs font-medium text-navy-muted">
                    Treatment Procedure
                    <select
                        value={planItemId}
                        onChange={(event) => {
                            const value = event.target.value;
                            onPlanItemChange(value);

                            const item = planItems.find(
                                (entry) => entry.id === value,
                            );

                            if (item) {
                                onProcedureChange(item.procedureName);
                            }
                        }}
                        disabled={!planId || editing}
                        className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-sm text-navy disabled:bg-slate-50"
                    >
                        <option value="">Select treatment procedure</option>
                        {planItems.map((item) => (
                            <option key={item.id} value={item.id}>
                                Visit {item.visitNumber} · {item.procedureName}
                                {item.toothNumber
                                    ? ` · Tooth ${item.toothNumber}`
                                    : ""}
                            </option>
                        ))}
                    </select>
                </label>

                <Field
                    label="Instruction Title"
                    value={title}
                    onChange={onTitleChange}
                    placeholder="e.g. After Extraction Care"
                />

                <Field
                    label="Procedure"
                    value={procedure}
                    onChange={onProcedureChange}
                    placeholder="Procedure name"
                />
            </div>

            <TextArea
                label="Patient Care Instructions"
                value={content}
                onChange={onContentChange}
            />

            <button
                type="button"
                onClick={onSave}
                disabled={saving}
                className="mt-4 flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-xs font-bold text-white disabled:opacity-50"
            >
                <Plus className="size-4" />
                {saving
                    ? "Saving..."
                    : editing
                        ? "Update Draft"
                        : "Save Instruction Draft"}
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

function TextArea({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="mt-4 block text-xs font-medium text-navy-muted">
            {label}
            <textarea
                value={value}
                onChange={(event) => onChange(event.target.value)}
                rows={5}
                className="mt-1.5 w-full rounded-xl border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal"
            />
        </label>
    );
}