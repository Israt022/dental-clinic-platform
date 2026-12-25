"use client";

import type { PostOpInstruction } from "@/types/doctorPlans";

interface Props {
    instruction: PostOpInstruction;
}

export default function PostOpDetails({ instruction }: Props) {
    return (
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
    );
}