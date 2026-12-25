"use client";

import {
    Archive,
    Eye,
    Pencil,
    RefreshCw,
    Send,
    Trash2,
} from "lucide-react";

import type { PostOpInstruction } from "@/types/doctorPlans";
import {
    isDraftInstruction,
    isPublishedInstruction,
} from "./postOp.utils";
import PostOpDetails from "./PostOpDetails";

interface Props {
    patientName: string;
    instructions: PostOpInstruction[];
    loading: boolean;
    actionId: string | null;
    viewingId: string | null;
    onRefresh: () => void;
    onView: (id: string) => void;
    onEdit: (instruction: PostOpInstruction) => void;
    onDelete: (instruction: PostOpInstruction) => void;
    onPublish: (id: string) => void;
    onArchive: (id: string) => void;
}

export default function PostOpHistory({
    patientName,
    instructions,
    loading,
    actionId,
    viewingId,
    onRefresh,
    onView,
    onEdit,
    onDelete,
    onPublish,
    onArchive,
}: Props) {
    return (
        <section className="rounded-2xl border border-border-clinical bg-white p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-navy">
                        Patient Post-Op History
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        {patientName}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    className="rounded-lg border border-border-clinical p-2 text-navy-muted"
                    aria-label="Refresh post-op history"
                >
                    <RefreshCw
                        className={`size-4 ${loading ? "animate-spin" : ""}`}
                    />
                </button>
            </div>

            <div className="space-y-3">
                {instructions.map((instruction) => {
                    const draft = isDraftInstruction(instruction);
                    const published = isPublishedInstruction(instruction);
                    const busy = actionId === instruction.id;
                    const viewing = viewingId === instruction.id;

                    return (
                        <article
                            key={instruction.id}
                            className="rounded-xl border border-border-clinical p-4"
                        >
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div>
                                    <p className="font-semibold text-navy">
                                        {instruction.title}
                                    </p>

                                    <p className="mt-1 text-xs text-navy-muted">
                                        {instruction.procedure} · {instruction.status}
                                    </p>

                                    <p className="mt-1 text-xs text-navy-muted">
                                        Created: {new Date(instruction.createdAt).toLocaleString()}
                                        {instruction.publishedAt
                                            ? ` · Published: ${new Date(instruction.publishedAt).toLocaleString()}`
                                            : ""}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <ActionButton
                                        onClick={() => onView(instruction.id)}
                                        icon={<Eye className="size-3.5" />}
                                    >
                                        {viewing ? "Hide" : "View"}
                                    </ActionButton>

                                    {draft && (
                                        <>
                                            <ActionButton
                                                onClick={() => onEdit(instruction)}
                                                icon={<Pencil className="size-3.5" />}
                                            >
                                                Edit
                                            </ActionButton>

                                            <ActionButton
                                                danger
                                                disabled={busy}
                                                onClick={() => onDelete(instruction)}
                                                icon={<Trash2 className="size-3.5" />}
                                            >
                                                Delete
                                            </ActionButton>

                                            <ActionButton
                                                teal
                                                disabled={busy}
                                                onClick={() => onPublish(instruction.id)}
                                                icon={<Send className="size-3.5" />}
                                            >
                                                Publish
                                            </ActionButton>
                                        </>
                                    )}

                                    {published && (
                                        <ActionButton
                                            danger
                                            disabled={busy}
                                            onClick={() => onArchive(instruction.id)}
                                            icon={<Archive className="size-3.5" />}
                                        >
                                            Archive
                                        </ActionButton>
                                    )}
                                </div>
                            </div>

                            {viewing && (
                                <PostOpDetails instruction={instruction} />
                            )}
                        </article>
                    );
                })}

                {!instructions.length && !loading && (
                    <p className="py-5 text-center text-xs text-navy-muted">
                        No post-operative instructions found for this patient.
                    </p>
                )}
            </div>
        </section>
    );
}

function ActionButton({
    children,
    onClick,
    icon,
    danger,
    teal,
    disabled,
}: {
    children: React.ReactNode;
    onClick: () => void;
    icon: React.ReactNode;
    danger?: boolean;
    teal?: boolean;
    disabled?: boolean;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={`flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${danger
                    ? "border border-rose-200 text-rose-600"
                    : teal
                        ? "bg-teal/10 text-teal"
                        : "border border-border-clinical text-navy"
                }`}
        >
            {icon}
            {children}
        </button>
    );
}