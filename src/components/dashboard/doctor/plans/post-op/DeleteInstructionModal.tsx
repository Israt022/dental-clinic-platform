"use client";

import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";
import type { PostOpInstruction } from "@/types/doctorPlans";

interface Props {
    instruction: PostOpInstruction | null;
    deleting: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function DeleteInstructionModal({
    instruction,
    deleting,
    onClose,
    onConfirm,
}: Props) {
    if (!instruction) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !deleting) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-post-op-title"
                className="w-full max-w-md rounded-2xl border border-border-clinical bg-white p-5 shadow-2xl"
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                            <AlertTriangle className="size-5" />
                        </div>

                        <div>
                            <h2
                                id="delete-post-op-title"
                                className="font-bold text-navy"
                            >
                                Delete Instruction?
                            </h2>
                            <p className="mt-1 text-xs leading-5 text-navy-muted">
                                This draft instruction will be permanently deleted.
                                This action cannot be undone.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="rounded-lg p-1 text-navy-muted hover:bg-slate-100 disabled:opacity-50"
                        aria-label="Close delete dialog"
                    >
                        <X className="size-4" />
                    </button>
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-navy">
                        {instruction.title}
                    </p>
                    <p className="mt-1 text-xs text-navy-muted">
                        {instruction.procedure}
                    </p>
                </div>

                <div className="mt-5 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="rounded-xl border border-border-clinical px-4 py-2.5 text-xs font-semibold text-navy disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50"
                    >
                        {deleting
                            ? <Loader2 className="size-4 animate-spin" />
                            : <Trash2 className="size-4" />}
                        {deleting ? "Deleting..." : "Delete Instruction"}
                    </button>
                </div>
            </div>
        </div>
    );
}