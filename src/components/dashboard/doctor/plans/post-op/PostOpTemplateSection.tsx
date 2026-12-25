"use client";

import { FileText, Plus, X } from "lucide-react";
import type { PostOpTemplate } from "@/types/doctorPlans";

interface Props {
    templates: PostOpTemplate[];
    loading: boolean;
    saving: boolean;
    title: string;
    procedure: string;
    content: string;
    onTitleChange: (value: string) => void;
    onProcedureChange: (value: string) => void;
    onContentChange: (value: string) => void;
    onSave: () => void;
    onUseTemplate: (template: PostOpTemplate) => void;
}

export default function PostOpTemplateSection({
    templates,
    loading,
    saving,
    title,
    procedure,
    content,
    onTitleChange,
    onProcedureChange,
    onContentChange,
    onSave,
    onUseTemplate,
}: Props) {
    return (
        <section className="rounded-2xl border border-border-clinical bg-white p-5">
            <div className="mb-4">
                <h2 className="font-bold text-navy">Post-Op Care Templates</h2>
                <p className="mt-1 text-xs text-navy-muted">
                    Create reusable procedure-specific care instructions.
                </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <Field
                    label="Template Title"
                    value={title}
                    onChange={onTitleChange}
                    placeholder="e.g. Extraction Care"
                />
                <Field
                    label="Procedure"
                    value={procedure}
                    onChange={onProcedureChange}
                    placeholder="e.g. Tooth Extraction"
                />
            </div>

            <TextArea
                label="Template Instructions"
                value={content}
                onChange={onContentChange}
            />

            <button
                type="button"
                onClick={onSave}
                disabled={saving}
                className="mt-3 flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50"
            >
                <Plus className="size-4" />
                {saving ? "Saving..." : "Create Template"}
            </button>

            <div className="mt-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-navy-muted">
                    Available Templates
                </h3>

                <div className="grid gap-3 md:grid-cols-2">
                    {templates.map((template) => (
                        <button
                            key={template.id}
                            type="button"
                            onClick={() => onUseTemplate(template)}
                            className="rounded-xl border border-border-clinical p-4 text-left transition hover:border-teal"
                        >
                            <div className="flex items-start gap-3">
                                <FileText className="mt-0.5 size-4 shrink-0 text-teal" />
                                <span>
                                    <span className="block text-sm font-semibold text-navy">
                                        {template.title}
                                    </span>
                                    <span className="mt-1 block text-xs text-navy-muted">
                                        {template.procedure}
                                    </span>
                                    <span className="mt-2 block text-xs font-semibold text-teal">
                                        Use template
                                    </span>
                                </span>
                            </div>
                        </button>
                    ))}

                    {!templates.length && !loading && (
                        <p className="text-xs text-navy-muted">
                            No templates available.
                        </p>
                    )}
                </div>
            </div>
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
        <label className="mt-3 block text-xs font-medium text-navy-muted">
            {label}
            <textarea
                value={value}
                onChange={(event) => onChange(event.target.value)}
                rows={4}
                className="mt-1.5 w-full rounded-xl border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal"
            />
        </label>
    );
}