
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Plus, Send, FileText, RefreshCw, Pencil, Trash2,
    Eye, Archive, X,
} from "lucide-react";
import toast from "react-hot-toast";

import {
    createPostOpInstruction,
    createPostOpTemplate,
    getPatientPostOpInstructions,
    getPatientTreatmentPlans,
    getPostOpTemplates,
    publishPostOpInstruction,
    updatePostOpInstruction,
    deletePostOpInstruction,
    archivePostOpInstruction,
} from "@/services/doctorPlans";

import type {
    DoctorPatient,
    PostOpInstruction,
    PostOpTemplate,
    TreatmentPlan,
    PostOpInstructionInput,
} from "@/types/doctorPlans";

interface Props {
    patient: DoctorPatient;
}

export default function PostOpWorkspace({ patient }: Props) {
    const [templates, setTemplates] = useState<PostOpTemplate[]>([]);
    const [plans, setPlans] = useState<TreatmentPlan[]>([]);
    const [instructions, setInstructions] = useState<PostOpInstruction[]>([]);

    const [planId, setPlanId] = useState("");
    const [planItemId, setPlanItemId] = useState("");
    const [title, setTitle] = useState("");
    const [procedure, setProcedure] = useState("");
    const [content, setContent] = useState("");

    const [templateTitle, setTemplateTitle] = useState("");
    const [templateProcedure, setTemplateProcedure] = useState("");
    const [templateContent, setTemplateContent] = useState("");

    const [editingId, setEditingId] = useState<string | null>(null);
    const [viewingId, setViewingId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [actionId, setActionId] = useState<string | null>(null);

    const selectedPlan = plans.find((plan) => plan.id === planId);
    const planItems = Array.isArray(selectedPlan?.items) ? selectedPlan.items : [];

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const results = await Promise.allSettled([
                getPostOpTemplates(),
                getPatientTreatmentPlans(patient.id),
                getPatientPostOpInstructions(patient.id),
            ]);

            const [templateResult, planResult, instructionResult] = results;

            if (templateResult.status === "fulfilled") {
                setTemplates(templateResult.value);
            } else {
                setTemplates([]);
                toast.error(templateResult.reason instanceof Error ? templateResult.reason.message : "Could not load templates");
            }

            if (planResult.status === "fulfilled") {
                setPlans(planResult.value);
            } else {
                setPlans([]);
                toast.error(planResult.reason instanceof Error ? planResult.reason.message : "Could not load treatment plans");
            }

            if (instructionResult.status === "fulfilled") {
                setInstructions(instructionResult.value);
            } else {
                setInstructions([]);
                toast.error(instructionResult.reason instanceof Error ? instructionResult.reason.message : "Could not load instructions");
            }
        } finally {
            setLoading(false);
        }
    }, [patient.id]);

    useEffect(() => {
        void load();
    }, [load]);

    const resetForm = () => {
        setEditingId(null);
        setPlanId("");
        setPlanItemId("");
        setTitle("");
        setProcedure("");
        setContent("");
    };

    const useTemplate = (template: PostOpTemplate) => {
        setTitle(template.title);
        setProcedure(template.procedure);
        setContent(template.content);
        toast.success("Template loaded into the instruction form.");
        document.getElementById("post-op-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const saveTemplate = async () => {
        if (!templateTitle.trim() || !templateProcedure.trim() || !templateContent.trim()) {
            toast.error("Complete all template fields.");
            return;
        }

        setSaving(true);
        try {
            await createPostOpTemplate({
                title: templateTitle.trim(),
                procedure: templateProcedure.trim(),
                content: templateContent.trim(),
            });

            setTemplateTitle("");
            setTemplateProcedure("");
            setTemplateContent("");
            toast.success("Post-op template created.");
            await load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not create template");
        } finally {
            setSaving(false);
        }
    };

    const createOrUpdateInstruction = async () => {
        if (!planId || !title.trim() || !procedure.trim() || !content.trim()) {
            toast.error("Select a treatment plan and complete the instruction.");
            return;
        }

        const payload: PostOpInstructionInput = {
            patientId: patient.id,
            treatmentPlanItemId: planItemId || undefined,
            title: title.trim(),
            procedure: procedure.trim(),
            content: content.trim(),
        };

        setSaving(true);
        try {
            if (editingId) {
                await updatePostOpInstruction(editingId, payload);
                toast.success("Post-op instruction updated.");
            } else {
                await createPostOpInstruction(planId, payload);
                toast.success("Post-op instruction saved as draft.");
            }

            resetForm();
            await load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not save instruction");
        } finally {
            setSaving(false);
        }
    };

    const editInstruction = (instruction: PostOpInstruction) => {
        if (instruction.status !== "DRAFT") {
            toast.error("Only draft instructions can be edited.");
            return;
        }

        const linkedPlan = plans.find((plan) =>
            plan.items?.some((item) => item.id === instruction.treatmentPlanItemId),
        );

        if (!linkedPlan) {
            toast.error("The linked treatment plan is not available.");
            return;
        }

        setEditingId(instruction.id);
        setPlanId(linkedPlan.id);
        setPlanItemId(instruction.treatmentPlanItemId ?? "");
        setTitle(instruction.title);
        setProcedure(instruction.procedure);
        setContent(instruction.content);

        document.getElementById("post-op-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const viewInstruction = (id: string) => {
        setViewingId((current) => current === id ? null : id);
    };

    const removeInstruction = async (id: string) => {
        if (!window.confirm("Delete this draft post-op instruction permanently?")) return;

        setActionId(id);
        try {
            await deletePostOpInstruction(id);
            if (editingId === id) resetForm();
            if (viewingId === id) setViewingId(null);
            toast.success("Post-op instruction deleted.");
            await load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not delete instruction");
        } finally {
            setActionId(null);
        }
    };

    const publish = async (id: string) => {
        if (!window.confirm("Publish this instruction to the patient's portal?")) return;

        setActionId(id);
        try {
            await publishPostOpInstruction(id);
            toast.success("Instruction published to patient portal.");
            await load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not publish instruction");
        } finally {
            setActionId(null);
        }
    };

    const archive = async (id: string) => {
        if (!window.confirm("Archive this published instruction?")) return;

        setActionId(id);
        try {
            await archivePostOpInstruction(id);
            toast.success("Post-op instruction archived.");
            await load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not archive instruction");
        } finally {
            setActionId(null);
        }
    };

    return (
        <div className="space-y-6">
            <section className="rounded-2xl border border-border-clinical bg-white p-5">
                <div className="mb-4">
                    <h2 className="font-bold text-navy">Post-Op Care Templates</h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Create reusable procedure-specific care instructions.
                    </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Template Title" value={templateTitle} onChange={setTemplateTitle} placeholder="e.g. Extraction Care" />
                    <Field label="Procedure" value={templateProcedure} onChange={setTemplateProcedure} placeholder="e.g. Tooth Extraction" />
                </div>

                <div className="mt-3">
                    <TextArea label="Template Instructions" value={templateContent} onChange={setTemplateContent} />
                </div>

                <button type="button" onClick={() => void saveTemplate()} disabled={saving} className="mt-3 rounded-xl bg-teal px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50">
                    {saving ? "Saving..." : "Create Template"}
                </button>

                <div className="mt-5">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-navy-muted">
                        Available Templates
                    </h3>

                    <div className="grid gap-3 md:grid-cols-2">
                        {templates.map((template) => (
                            <button key={template.id} type="button" onClick={() => useTemplate(template)} className="rounded-xl border border-border-clinical p-4 text-left transition hover:border-teal">
                                <div className="flex items-start gap-3">
                                    <FileText className="mt-0.5 size-4 shrink-0 text-teal" />
                                    <span>
                                        <span className="block text-sm font-semibold text-navy">{template.title}</span>
                                        <span className="mt-1 block text-xs text-navy-muted">{template.procedure}</span>
                                        <span className="mt-2 block text-xs font-semibold text-teal">Use template</span>
                                    </span>
                                </div>
                            </button>
                        ))}
                        {!templates.length && !loading && (
                            <p className="text-xs text-navy-muted">No templates available.</p>
                        )}
                    </div>
                </div>
            </section>

            <section id="post-op-form" className="scroll-mt-6 rounded-2xl border border-border-clinical bg-white p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-navy">
                            {editingId ? "Edit Post-Op Instruction" : "Create Patient Instruction"}
                        </h2>
                        <p className="mt-1 text-xs text-navy-muted">
                            Patient: {patient.name} · Link the instruction to a treatment plan and procedure.
                        </p>
                    </div>
                    {editingId && (
                        <button type="button" onClick={resetForm} className="flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy">
                            <X className="size-4" /> Cancel edit
                        </button>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-navy-muted">
                        Treatment Plan
                        <select
                            value={planId}
                            onChange={(event) => {
                                setPlanId(event.target.value);
                                setPlanItemId("");
                            }}
                            disabled={!!editingId}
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
                                setPlanItemId(value);
                                const item = planItems.find((entry) => entry.id === value);
                                if (item) setProcedure(item.procedureName);
                            }}
                            disabled={!planId || !!editingId}
                            className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-sm text-navy disabled:bg-slate-50"
                        >
                            <option value="">General plan instruction</option>
                            {planItems.map((item) => (
                                <option key={item.id} value={item.id}>
                                    Visit {item.visitNumber} · {item.procedureName}
                                    {item.toothNumber ? ` · Tooth ${item.toothNumber}` : ""}
                                </option>
                            ))}
                        </select>
                    </label>

                    <Field label="Instruction Title" value={title} onChange={setTitle} placeholder="e.g. After Extraction Care" />
                    <Field label="Procedure" value={procedure} onChange={setProcedure} placeholder="Procedure name" />
                </div>

                <div className="mt-4">
                    <TextArea label="Patient Care Instructions" value={content} onChange={setContent} />
                </div>

                <button type="button" onClick={() => void createOrUpdateInstruction()} disabled={saving} className="mt-4 flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-xs font-bold text-white disabled:opacity-50">
                    <Plus className="size-4" />
                    {saving ? "Saving..." : editingId ? "Update Draft" : "Save Instruction Draft"}
                </button>
            </section>

            <section className="rounded-2xl border border-border-clinical bg-white p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-navy">Patient Post-Op History</h2>
                        <p className="mt-1 text-xs text-navy-muted">{patient.name}</p>
                    </div>
                    <button type="button" onClick={() => void load()} disabled={loading} className="rounded-lg border border-border-clinical p-2 text-navy-muted">
                        <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
                    </button>
                </div>

                <div className="space-y-3">
                    {instructions.map((instruction) => (
                        <article key={instruction.id} className="rounded-xl border border-border-clinical p-4">
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div>
                                    <p className="font-semibold text-navy">{instruction.title}</p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        {instruction.procedure} · {instruction.status}
                                    </p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        Created: {new Date(instruction.createdAt).toLocaleString()}
                                        {instruction.publishedAt ? ` · Published: ${new Date(instruction.publishedAt).toLocaleString()}` : ""}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <ActionButton onClick={() => viewInstruction(instruction.id)} icon={<Eye className="size-3.5" />}>
                                        {viewingId === instruction.id ? "Hide" : "View"}
                                    </ActionButton>

                                    {instruction.status === "DRAFT" && (
                                        <>
                                            <ActionButton onClick={() => editInstruction(instruction)} icon={<Pencil className="size-3.5" />}>Edit</ActionButton>
                                            <ActionButton danger disabled={actionId === instruction.id} onClick={() => void removeInstruction(instruction.id)} icon={<Trash2 className="size-3.5" />}>Delete</ActionButton>
                                            <ActionButton teal disabled={actionId === instruction.id} onClick={() => void publish(instruction.id)} icon={<Send className="size-3.5" />}>Publish</ActionButton>
                                        </>
                                    )}

                                    {instruction.status === "PUBLISHED" && (
                                        <ActionButton danger disabled={actionId === instruction.id} onClick={() => void archive(instruction.id)} icon={<Archive className="size-3.5" />}>Archive</ActionButton>
                                    )}
                                </div>
                            </div>

                            {viewingId === instruction.id && (
                                <div className="mt-4 border-t border-border-clinical pt-4">
                                    <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-muted">
                                        Patient Care Instructions
                                    </p>
                                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-navy">
                                        {instruction.content}
                                    </p>
                                    {instruction.treatmentPlanItemId && (
                                        <p className="mt-3 text-xs text-navy-muted">
                                            Linked treatment procedure ID: {instruction.treatmentPlanItemId}
                                        </p>
                                    )}
                                </div>
                            )}
                        </article>
                    ))}

                    {!instructions.length && !loading && (
                        <p className="py-5 text-center text-xs text-navy-muted">
                            No post-operative instructions found for this patient.
                        </p>
                    )}
                </div>
            </section>
        </div>
    );
}

function Field({
    label, value, onChange, placeholder,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="mt-1.5 w-full rounded-lg border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal" />
        </label>
    );
}

function TextArea({
    label, value, onChange,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={5} className="mt-1.5 w-full rounded-xl border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal" />
        </label>
    );
}

function ActionButton({
    children, onClick, icon, danger, teal, disabled,
}: {
    children: React.ReactNode;
    onClick: () => void;
    icon: React.ReactNode;
    danger?: boolean;
    teal?: boolean;
    disabled?: boolean;
}) {
    return (
        <button type="button" onClick={onClick} disabled={disabled} className={`flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${danger ? "border border-rose-200 text-rose-600" : teal ? "bg-teal/10 text-teal" : "border border-border-clinical text-navy"}`}>
            {icon}{children}
        </button>
    );
}
