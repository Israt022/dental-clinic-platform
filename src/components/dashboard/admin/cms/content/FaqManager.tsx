"use client";

import { useState } from "react";
import {
    Edit3,
    Eye,
    EyeOff,
    HelpCircle,
    Loader2,
    Plus,
    Save,
    Trash2,
    X,
} from "lucide-react";
import type { CmsFaqItem } from "@/services/cmsContent";

export interface FaqFormPayload {
    question: string;
    answer: string;
    category: string;
    displayOrder: number;
    isActive: boolean;
}

interface FaqManagerProps {
    faqs: CmsFaqItem[];
    busyId: string | null;
    onSaveFaq: (payload: FaqFormPayload, editingId?: string) => Promise<void>;
    onToggleFaq: (faq: CmsFaqItem) => Promise<void>;
    onDeleteFaq: (faq: CmsFaqItem) => Promise<void>;
}

function FaqModal({
    editingFaq,
    nextOrder,
    onClose,
    onSave,
}: {
    editingFaq: CmsFaqItem | null;
    nextOrder: number;
    onClose: () => void;
    onSave: (payload: FaqFormPayload, editingId?: string) => Promise<void>;
}) {
    const [question, setQuestion] = useState(editingFaq?.question ?? "");
    const [answer, setAnswer] = useState(editingFaq?.answer ?? "");
    const [category, setCategory] = useState(
        editingFaq?.category ?? "General & Preventive",
    );
    const [displayOrder, setDisplayOrder] = useState(
        editingFaq?.displayOrder ?? nextOrder,
    );
    const [isActive, setIsActive] = useState(editingFaq?.isActive ?? true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        if (!question.trim() || !answer.trim()) {
            setError("Question and answer are required.");
            return;
        }

        try {
            setSaving(true);
            await onSave(
                {
                    question: question.trim(),
                    answer: answer.trim(),
                    category: category.trim() || "General",
                    displayOrder: Math.max(1, displayOrder),
                    isActive,
                },
                editingFaq?.id,
            );
            onClose();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to save FAQ.",
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !saving) onClose();
            }}
        >
            <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <h3 className="text-lg font-semibold text-navy">
                        {editingFaq ? "Edit Clinical FAQ" : "Add Clinical FAQ"}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-navy-muted hover:bg-ice disabled:opacity-50"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Question *
                        </span>
                        <input
                            type="text"
                            value={question}
                            disabled={saving}
                            onChange={(e) => setQuestion(e.target.value)}
                            className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Answer *
                        </span>
                        <textarea
                            rows={3}
                            value={answer}
                            disabled={saving}
                            onChange={(e) => setAnswer(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Category
                            </span>
                            <input
                                type="text"
                                value={category}
                                disabled={saving}
                                onChange={(e) => setCategory(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Display Order
                            </span>
                            <input
                                type="number"
                                min={1}
                                value={displayOrder}
                                disabled={saving}
                                onChange={(e) =>
                                    setDisplayOrder(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                        <input
                            type="checkbox"
                            checked={isActive}
                            disabled={saving}
                            onChange={(e) => setIsActive(e.target.checked)}
                            className="size-4 accent-teal"
                        />
                        Enabled for Public Pages
                    </label>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                        >
                            {saving ? (
                                <Loader2 className="size-4 animate-spin" />
                            ) : (
                                <Save className="size-4" />
                            )}
                            {saving ? "Saving..." : "Save FAQ"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function FaqManager({
    faqs,
    busyId,
    onSaveFaq,
    onToggleFaq,
    onDeleteFaq,
}: FaqManagerProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingFaq, setEditingFaq] = useState<CmsFaqItem | null>(null);

    const sortedFaqs = [...faqs].sort(
        (a, b) => a.displayOrder - b.displayOrder,
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-border-clinical bg-white p-4 shadow-sm">
                <div>
                    <h2 className="text-base font-bold text-navy">
                        Clinical FAQ Manager
                    </h2>
                    <p className="text-xs text-navy-muted">
                        Manage pre-op, post-op, and clinic policy FAQs with
                        display ordering.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setEditingFaq(null);
                        setModalOpen(true);
                    }}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-4 text-sm font-semibold text-white hover:bg-teal-hover"
                >
                    <Plus className="size-4" />
                    Add FAQ
                </button>
            </div>

            {sortedFaqs.length === 0 ? (
                <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                    <HelpCircle className="mx-auto size-10 text-navy-muted" />
                    <h3 className="mt-4 font-semibold text-navy">
                        No FAQs configured
                    </h3>
                    <p className="mt-1 text-sm text-navy-muted">
                        Add a clinical FAQ to display on public pages.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {sortedFaqs.map((faq) => {
                        const isBusy = busyId === faq.id;
                        return (
                            <div
                                key={faq.id}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-border-clinical bg-white p-5 shadow-sm sm:flex-row sm:items-start"
                            >
                                <div className="space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2 text-xs">
                                        <span className="rounded bg-ice px-2 py-0.5 font-bold text-navy tabular-nums">
                                            #{faq.displayOrder}
                                        </span>
                                        <span className="rounded-full bg-mint px-2.5 py-0.5 font-semibold text-teal">
                                            {faq.category}
                                        </span>
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() => void onToggleFaq(faq)}
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold disabled:opacity-50 ${
                                                faq.isActive
                                                    ? "bg-emerald-50 text-emerald-700"
                                                    : "bg-ice text-navy-muted"
                                            }`}
                                        >
                                            {faq.isActive ? (
                                                <Eye className="size-3" />
                                            ) : (
                                                <EyeOff className="size-3" />
                                            )}
                                            {faq.isActive
                                                ? "Active"
                                                : "Disabled"}
                                        </button>
                                    </div>
                                    <h3 className="text-sm font-bold text-navy">
                                        {faq.question}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-navy-muted">
                                        {faq.answer}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() => {
                                            setEditingFaq(faq);
                                            setModalOpen(true);
                                        }}
                                        className="inline-flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal disabled:opacity-50"
                                    >
                                        <Edit3 className="size-3.5" />
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() => void onDeleteFaq(faq)}
                                        className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                                    >
                                        <Trash2 className="size-3.5" />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {modalOpen && (
                <FaqModal
                    key={editingFaq?.id ?? "new-faq"}
                    editingFaq={editingFaq}
                    nextOrder={faqs.length + 1}
                    onClose={() => setModalOpen(false)}
                    onSave={onSaveFaq}
                />
            )}
        </div>
    );
}
