
"use client";

import {
    Eye,
    Pencil,
    RefreshCw,
    Send,
    Trash2,
} from "lucide-react";

import type { TreatmentPlan } from "@/types/doctorPlans";
import { formatStatus, normalizeStatus } from "./treatmentPlan.utils";

interface Props {
    patientName: string;
    plans: TreatmentPlan[];
    loading: boolean;
    viewingId: string | null;
    actionId: string | null;
    onRefresh: () => void;
    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
    onSend: (id: string) => void;
}

export default function TreatmentPlanHistory({
    patientName,
    plans,
    loading,
    viewingId,
    actionId,
    onRefresh,
    onView,
    onEdit,
    onDelete,
    onSend,
}: Props) {
    return (
        <section className="rounded-2xl border border-border-clinical bg-white p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-navy">Treatment Plan History</h2>
                    <p className="mt-1 text-xs text-navy-muted">{patientName}</p>
                </div>

                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    aria-label="Refresh treatment plans"
                    className="rounded-lg border border-border-clinical p-2 text-navy-muted disabled:opacity-50"
                >
                    <RefreshCw
                        className={`size-4 ${loading ? "animate-spin" : ""}`}
                    />
                </button>
            </div>

            <div className="space-y-3">
                {plans.map((plan, planIndex) => {
                    const planId = plan.id;
                    const planStatus = normalizeStatus(plan.status);

                    // Missing status fallback; backend must still validate all actions.
                    const isDraft = !planStatus || planStatus === "DRAFT";
                    const planItems = Array.isArray(plan.items) ? plan.items : [];
                    const isBusy = actionId === planId;

                    return (
                        <article
                            key={planId || `treatment-plan-${planIndex}`}
                            className="rounded-xl border border-border-clinical p-4"
                        >
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-navy">
                                        {plan.title || "Untitled Treatment Plan"}
                                    </h3>

                                    <p className="mt-1 text-xs text-navy-muted">
                                        {formatStatus(plan.status)}
                                        {" · "}
                                        Consent: {formatStatus(plan.consentStatus)}
                                    </p>

                                    <p className="mt-1 text-xs text-navy-muted">
                                        {planItems.length} procedures
                                        {" · "}
                                        Total: {Number(plan.totalCost ?? 0).toLocaleString()}
                                        {" · "}
                                        Deposit: {Number(plan.depositAmount ?? 0).toLocaleString()}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <ActionButton
                                        onClick={() => onView(planId)}
                                        disabled={!planId || isBusy}
                                        icon={<Eye className="size-3.5" />}
                                    >
                                        {viewingId === planId ? "Hide" : "View"}
                                    </ActionButton>

                                    {isDraft && (
                                        <>
                                            <ActionButton
                                                onClick={() => onEdit(planId)}
                                                disabled={!planId || isBusy}
                                                icon={<Pencil className="size-3.5" />}
                                            >
                                                Edit
                                            </ActionButton>

                                            <ActionButton
                                                danger
                                                onClick={() => onDelete(planId)}
                                                disabled={!planId || isBusy}
                                                icon={<Trash2 className="size-3.5" />}
                                            >
                                                Delete
                                            </ActionButton>

                                            <ActionButton
                                                teal
                                                onClick={() => onSend(planId)}
                                                disabled={!planId || isBusy}
                                                icon={<Send className="size-3.5" />}
                                            >
                                                Send for Consent
                                            </ActionButton>
                                        </>
                                    )}
                                </div>
                            </div>

                            {viewingId === planId && (
                                <div className="mt-4 space-y-3 border-t border-border-clinical pt-4">
                                    <Detail
                                        label="Diagnosis"
                                        value={plan.diagnosis || "Not provided"}
                                    />

                                    <Detail
                                        label="Clinical Notes"
                                        value={plan.notes || "No notes"}
                                    />

                                    <p className="text-xs font-bold text-navy">
                                        Procedures
                                    </p>

                                    {planItems.length > 0 ? (
                                        planItems.map((item, itemIndex) => (
                                            <div
                                                key={
                                                    item.id ||
                                                    `${planId || "plan"}-procedure-${itemIndex}`
                                                }
                                                className="rounded-lg bg-slate-50 p-3"
                                            >
                                                <p className="text-sm font-semibold text-navy">
                                                    Visit {item.visitNumber ?? 1}
                                                    {" · "}
                                                    {item.procedureName || "Unnamed procedure"}
                                                </p>

                                                <p className="mt-1 text-xs text-navy-muted">
                                                    {item.toothNumber
                                                        ? `Tooth ${item.toothNumber}`
                                                        : "No tooth specified"}
                                                    {item.surface ? ` · ${item.surface}` : ""}
                                                    {" · "}
                                                    {formatStatus(item.status)}
                                                    {" · "}
                                                    {Number(item.price ?? 0).toLocaleString()}
                                                </p>

                                                {item.notes && (
                                                    <p className="mt-2 whitespace-pre-wrap text-xs text-navy-muted">
                                                        {item.notes}
                                                    </p>
                                                )}
                                            </div>
                                        ))
                                    ) : (
                                        <p className="rounded-lg bg-slate-50 p-3 text-xs text-navy-muted">
                                            No procedure details available.
                                        </p>
                                    )}
                                </div>
                            )}
                        </article>
                    );
                })}

                {!plans.length && !loading && (
                    <p className="py-5 text-center text-xs text-navy-muted">
                        No treatment plans for this patient.
                    </p>
                )}

                {loading && plans.length === 0 && (
                    <p className="py-5 text-center text-xs text-navy-muted">
                        Loading treatment plans...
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
    const colorClass = danger
        ? "border border-rose-200 text-rose-600"
        : teal
            ? "bg-teal/10 text-teal"
            : "border border-border-clinical text-navy";

    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={`flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${colorClass}`}
        >
            {icon}
            {children}
        </button>
    );
}

function Detail({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-muted">
                {label}
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-navy">
                {value}
            </p>
        </div>
    );
}
