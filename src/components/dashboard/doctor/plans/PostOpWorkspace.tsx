"use client";

import { useCallback, useEffect, useState } from "react";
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

import PostOpTemplateSection from "./post-op/PostOpTemplateSection";
import PostOpInstructionForm from "./post-op/PostOpInstructionForm";
import PostOpHistory from "./post-op/PostOpHistory";
import DeleteInstructionModal from "./post-op/DeleteInstructionModal";

import {
    getInstructionPayload,
    getLinkedPlan,
    getTemplatePayload,
    isDraftInstruction,
    isPublishedInstruction,
} from "./post-op/postOp.utils";

interface Props {
    patient: DoctorPatient;
}

export default function PostOpWorkspace({ patient }: Props) {
    // Data
    const [templates, setTemplates] = useState<PostOpTemplate[]>([]);
    const [plans, setPlans] = useState<TreatmentPlan[]>([]);
    const [instructions, setInstructions] = useState<PostOpInstruction[]>([]);

    // Instruction form
    const [planId, setPlanId] = useState("");
    const [planItemId, setPlanItemId] = useState("");
    const [title, setTitle] = useState("");
    const [procedure, setProcedure] = useState("");
    const [content, setContent] = useState("");

    // Template form
    const [templateTitle, setTemplateTitle] = useState("");
    const [templateProcedure, setTemplateProcedure] = useState("");
    const [templateContent, setTemplateContent] = useState("");

    // UI state
    const [editingId, setEditingId] = useState<string | null>(null);
    const [viewingId, setViewingId] = useState<string | null>(null);
    const [deleteTarget, setDeleteTarget] =
        useState<PostOpInstruction | null>(null);

    // Loading state
    const [loading, setLoading] = useState(false);
    const [templateSaving, setTemplateSaving] = useState(false);
    const [instructionSaving, setInstructionSaving] = useState(false);
    const [actionId, setActionId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    // ----------------------------------------
    // Load data
    // ----------------------------------------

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
                toast.error(
                    templateResult.reason instanceof Error
                        ? templateResult.reason.message
                        : "Could not load templates",
                );
            }

            if (planResult.status === "fulfilled") {
                setPlans(planResult.value);
            } else {
                setPlans([]);
                toast.error(
                    planResult.reason instanceof Error
                        ? planResult.reason.message
                        : "Could not load treatment plans",
                );
            }

            if (instructionResult.status === "fulfilled") {
                setInstructions(instructionResult.value);
            } else {
                setInstructions([]);
                toast.error(
                    instructionResult.reason instanceof Error
                        ? instructionResult.reason.message
                        : "Could not load instructions",
                );
            }
        } finally {
            setLoading(false);
        }
    }, [patient.id]);

    useEffect(() => {
        void load();
    }, [load]);

    // ----------------------------------------
    // Reset instruction form
    // ----------------------------------------

    const resetForm = () => {
        setEditingId(null);
        setPlanId("");
        setPlanItemId("");
        setTitle("");
        setProcedure("");
        setContent("");
    };

    // ----------------------------------------
    // Use template
    // ----------------------------------------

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

    // ----------------------------------------
    // Create template
    // ----------------------------------------

    const saveTemplate = async () => {
        if (
            !templateTitle.trim() ||
            !templateProcedure.trim() ||
            !templateContent.trim()
        ) {
            toast.error("Complete all template fields.");
            return;
        }

        setTemplateSaving(true);

        try {
            await createPostOpTemplate(
                getTemplatePayload(
                    templateTitle,
                    templateProcedure,
                    templateContent,
                ),
            );

            setTemplateTitle("");
            setTemplateProcedure("");
            setTemplateContent("");

            toast.success("Post-op template created.");
            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not create template",
            );
        } finally {
            setTemplateSaving(false);
        }
    };

    // ----------------------------------------
    // Create / Update instruction
    // ----------------------------------------

    const saveInstruction = async () => {
        if (!planId) {
            toast.error("Select a treatment plan.");
            return;
        }

        if (!planItemId) {
            toast.error("Select a treatment plan procedure.");
            return;
        }

        if (!title.trim() || !procedure.trim() || !content.trim()) {
            toast.error("Complete the instruction fields.");
            return;
        }

        const selectedPlan = plans.find((plan) => plan.id === planId);

        const selectedItem = selectedPlan?.items?.find(
            (item) => item.id === planItemId,
        );

        if (!selectedItem) {
            toast.error("Selected treatment procedure is invalid.");
            return;
        }

        const payload: PostOpInstructionInput = getInstructionPayload(
            patient.id,
            selectedItem.id,
            title,
            procedure,
            content,
        );

        setInstructionSaving(true);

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
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not save instruction",
            );
        } finally {
            setInstructionSaving(false);
        }
    };
    // ----------------------------------------
    // Edit instruction
    // ----------------------------------------

    const editInstruction = (instruction: PostOpInstruction) => {
        if (!isDraftInstruction(instruction)) {
            toast.error("Only draft instructions can be edited.");
            return;
        }

        const linkedPlan = getLinkedPlan(instruction, plans);

        if (!linkedPlan) {
            toast.error(
                "The linked treatment plan is not available. Refresh the history and try again.",
            );
            return;
        }

        setEditingId(instruction.id);
        setPlanId(linkedPlan.id);
        setPlanItemId(instruction.treatmentPlanItemId ?? "");
        setTitle(instruction.title);
        setProcedure(instruction.procedure);
        setContent(instruction.content);
        setViewingId(null);

        document.getElementById("post-op-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    // ----------------------------------------
    // View instruction
    // ----------------------------------------

    const viewInstruction = (id: string) => {
        setViewingId((current) => current === id ? null : id);
    };

    // ----------------------------------------
    // Open delete modal
    // ----------------------------------------

    const requestDelete = (instruction: PostOpInstruction) => {
        if (!isDraftInstruction(instruction)) {
            toast.error("Only draft instructions can be deleted.");
            return;
        }

        setDeleteTarget(instruction);
    };

    // ----------------------------------------
    // Confirm delete
    // ----------------------------------------

    const confirmDelete = async () => {
        if (!deleteTarget) return;

        const id = deleteTarget.id;
        setDeleting(true);

        try {
            await deletePostOpInstruction(id);

            if (editingId === id) {
                resetForm();
            }

            if (viewingId === id) {
                setViewingId(null);
            }

            setDeleteTarget(null);

            toast.success("Post-op instruction deleted.");
            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not delete instruction",
            );
        } finally {
            setDeleting(false);
        }
    };

    // ----------------------------------------
    // Publish instruction
    // ----------------------------------------

    const publish = async (id: string) => {
        const instruction = instructions.find(
            (item) => item.id === id,
        );

        if (!instruction || !isDraftInstruction(instruction)) {
            toast.error("Only draft instructions can be published.");
            return;
        }

        setActionId(id);

        try {
            await publishPostOpInstruction(id);

            toast.success("Instruction published to patient portal.");
            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not publish instruction",
            );
        } finally {
            setActionId(null);
        }
    };

    // ----------------------------------------
    // Archive instruction
    // ----------------------------------------

    const archive = async (id: string) => {
        const instruction = instructions.find(
            (item) => item.id === id,
        );

        if (!instruction || !isPublishedInstruction(instruction)) {
            toast.error("Only published instructions can be archived.");
            return;
        }

        setActionId(id);

        try {
            await archivePostOpInstruction(id);

            toast.success("Post-op instruction archived.");
            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not archive instruction",
            );
        } finally {
            setActionId(null);
        }
    };

    // ----------------------------------------
    // Render
    // ----------------------------------------

    return (
        <>
            <div className="space-y-6">
                <PostOpTemplateSection
                    templates={templates}
                    loading={loading}
                    saving={templateSaving}
                    title={templateTitle}
                    procedure={templateProcedure}
                    content={templateContent}
                    onTitleChange={setTemplateTitle}
                    onProcedureChange={setTemplateProcedure}
                    onContentChange={setTemplateContent}
                    onSave={() => void saveTemplate()}
                    onUseTemplate={useTemplate}
                />

                <PostOpInstructionForm
                    patient={patient}
                    plans={plans}
                    planId={planId}
                    planItemId={planItemId}
                    title={title}
                    procedure={procedure}
                    content={content}
                    editing={Boolean(editingId)}
                    saving={instructionSaving}
                    onPlanChange={(value) => {
                        setPlanId(value);
                        setPlanItemId("");
                        setProcedure("");
                    }}
                    onPlanItemChange={setPlanItemId}
                    onTitleChange={setTitle}
                    onProcedureChange={setProcedure}
                    onContentChange={setContent}
                    onSave={() => void saveInstruction()}
                    onCancel={resetForm}
                />

                <PostOpHistory
                    patientName={patient.name}
                    instructions={instructions}
                    loading={loading}
                    actionId={actionId}
                    viewingId={viewingId}
                    onRefresh={() => void load()}
                    onView={viewInstruction}
                    onEdit={editInstruction}
                    onDelete={requestDelete}
                    onPublish={(id) => void publish(id)}
                    onArchive={(id) => void archive(id)}
                />
            </div>

            <DeleteInstructionModal
                instruction={deleteTarget}
                deleting={deleting}
                onClose={() => {
                    if (!deleting) setDeleteTarget(null);
                }}
                onConfirm={() => void confirmDelete()}
            />
        </>
    );
}