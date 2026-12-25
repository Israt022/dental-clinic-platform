import type {
    PostOpInstruction,
    PostOpTemplate,
    TreatmentPlan,
} from "@/types/doctorPlans";

export const isDraftInstruction = (instruction: PostOpInstruction) =>
    String(instruction.status).toUpperCase() === "DRAFT";

export const isPublishedInstruction = (instruction: PostOpInstruction) =>
    String(instruction.status).toUpperCase() === "PUBLISHED";

export const getPlanItems = (plan?: TreatmentPlan) =>
    Array.isArray(plan?.items) ? plan.items : [];

export const getLinkedPlan = (
    instruction: PostOpInstruction,
    plans: TreatmentPlan[],
): TreatmentPlan | undefined => {
    // Prefer the treatment plan ID when the API returns it.
    const planId = (
        instruction as PostOpInstruction & { treatmentPlanId?: string }
    ).treatmentPlanId;

    if (planId) {
        return plans.find((plan) => plan.id === planId);
    }

    // Fallback for instructions linked to a specific treatment-plan item.
    if (instruction.treatmentPlanItemId) {
        return plans.find((plan) =>
            plan.items?.some(
                (item) => item.id === instruction.treatmentPlanItemId,
            ),
        );
    }

    return undefined;
};

export const getTemplatePayload = (
    title: string,
    procedure: string,
    content: string,
) => ({
    title: title.trim(),
    procedure: procedure.trim(),
    content: content.trim(),
});

export const getInstructionPayload = (
    patientId: string,
    planItemId: string,
    title: string,
    procedure: string,
    content: string,
) => ({
    patientId,
    treatmentPlanItemId: planItemId || undefined,
    title: title.trim(),
    procedure: procedure.trim(),
    content: content.trim(),
});