"use client";

import {
    Download,
    Eye,
    Pencil,
    RefreshCw,
    Send,
    Trash2,
} from "lucide-react";

import type { PrescriptionRecord } from "@/types/doctorPlans";
import { isDraftPrescription } from "./prescription.utils";
import PrescriptionDetails from "./PrescriptionDetails";

interface Props {
    patientName: string;
    records: PrescriptionRecord[];
    loading: boolean;
    actionId: string | null;
    viewingId: string | null;
    onRefresh: () => void;
    onView: (record: PrescriptionRecord) => void;
    onEdit: (record: PrescriptionRecord) => void;
    onDelete: (id: string) => void;
    onIssue: (id: string) => void;
    onDownload: (id: string) => void;
}

export default function PrescriptionHistory({
    patientName,
    records,
    loading,
    actionId,
    viewingId,
    onRefresh,
    onView,
    onEdit,
    onDelete,
    onIssue,
    onDownload,
}: Props) {
    return (
        <section className="rounded-2xl border border-border-clinical bg-white p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-navy">Prescription History</h2>
                    <p className="mt-1 text-xs text-navy-muted">{patientName}</p>
                </div>

                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    className="rounded-lg border border-border-clinical p-2 text-navy-muted"
                    aria-label="Refresh prescription history"
                >
                    <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
                </button>
            </div>

            <div className="space-y-3">
                {records.map((record) => {
                    const draft = isDraftPrescription(record);
                    const viewing = viewingId === record.id;

                    return (
                        <article
                            key={record.id}
                            className="rounded-xl border border-border-clinical p-4"
                        >
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div>
                                    <p className="font-semibold text-navy">
                                        {record.title}
                                    </p>

                                    <p className="mt-1 text-xs text-navy-muted">
                                        {record.diagnosis || "No diagnosis"} · {record.status}
                                    </p>

                                    <p className="mt-1 text-xs text-navy-muted">
                                        {new Date(record.createdAt).toLocaleString()}
                                        {record.issuedAt
                                            ? ` · Issued ${new Date(record.issuedAt).toLocaleString()}`
                                            : ""}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <ActionButton
                                        onClick={() => onView(record)}
                                        icon={<Eye className="size-3.5" />}
                                    >
                                        {viewing ? "Hide" : "View"}
                                    </ActionButton>

                                    {draft && (
                                        <>
                                            <ActionButton
                                                onClick={() => onEdit(record)}
                                                icon={<Pencil className="size-3.5" />}
                                            >
                                                Edit
                                            </ActionButton>

                                            <ActionButton
                                                danger
                                                disabled={actionId === record.id}
                                                onClick={() => onDelete(record.id)}
                                                icon={<Trash2 className="size-3.5" />}
                                            >
                                                Delete
                                            </ActionButton>

                                            <ActionButton
                                                teal
                                                disabled={actionId === record.id}
                                                onClick={() => onIssue(record.id)}
                                                icon={<Send className="size-3.5" />}
                                            >
                                                Issue
                                            </ActionButton>
                                        </>
                                    )}

                                    {String(record.status).toUpperCase() === "ISSUED" && (
                                        <ActionButton
                                            teal
                                            disabled={actionId === record.id}
                                            onClick={() => onDownload(record.id)}
                                            icon={<Download className="size-3.5" />}
                                        >
                                            Download PDF
                                        </ActionButton>
                                    )}
                                </div>
                            </div>

                            {viewing && <PrescriptionDetails record={record} />}
                        </article>
                    );
                })}

                {!records.length && !loading && (
                    <p className="py-5 text-center text-xs text-navy-muted">
                        No prescriptions found for this patient.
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