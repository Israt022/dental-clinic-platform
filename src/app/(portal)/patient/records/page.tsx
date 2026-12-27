"use client";

import { useEffect, useState } from "react";
import {
    FileText,
    Image as ImageIcon,
    Activity,
    ArrowUpRight,
} from "lucide-react";

import {
    PageHeading,
    Panel,
} from "@/components/dashboard/patient/PatientUI";

import Odontogram from "@/components/dashboard/patient/Odontogram";
import { DiagnosticImageViewer } from "@/components/dashboard/patient/DiagnosticImageViewer";
import { TreatmentPlanDetailModal } from "@/components/dashboard/patient/TreatmentPlanDetailModal";

import {
    getPatientRecordsSummary,
    getPatientDiagnostics,
    getPatientTreatmentPlans,
    type PatientTooth,
    type DiagnosticRecord,
    type PatientTreatmentPlan,
} from "@/services/patientRecords";

function formatDoctorName(name: string) {
    const trimmed = name.trim();
    if (/^dr\.?\s/i.test(trimmed)) return trimmed;
    return `Dr. ${trimmed}`;
}

function formatPlanStatus(status: string) {
    return status.replace(/([a-z])([A-Z])/g, "$1 $2");
}

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function formatCurrency(amount: number) {
    return `৳${Number(amount).toLocaleString("en-BD")}`;
}

type RecordsFilter = "all" | "diagnostics" | "treatment";

export default function PatientRecordsPage() {
    const [teeth, setTeeth] = useState<PatientTooth[]>([]);
    const [records, setRecords] = useState<DiagnosticRecord[]>([]);
    const [treatmentPlans, setTreatmentPlans] = useState<
        PatientTreatmentPlan[]
    >([]);
    const [activeFilter, setActiveFilter] =
        useState<RecordsFilter>("all");
    const [selectedDiagnostic, setSelectedDiagnostic] =
        useState<DiagnosticRecord | null>(null);
    const [selectedPlan, setSelectedPlan] =
        useState<PatientTreatmentPlan | null>(null);


    const [stats, setStats] = useState({
        totalRecords: 0,
        diagnosticImages: 0,
        treatmentPlans: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadRecords = async () => {
            try {
                setLoading(true);
                setError("");

                const [summaryResponse, diagnosticsResponse, plansResponse] =
                    await Promise.all([
                        getPatientRecordsSummary(),
                        getPatientDiagnostics(),
                        getPatientTreatmentPlans(),
                    ]);

                setStats(summaryResponse.data.stats);
                setTeeth(summaryResponse.data.teeth);
                setRecords(diagnosticsResponse.data);
                setTreatmentPlans(plansResponse.data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load dental records."
                );
            } finally {
                setLoading(false);
            }
        };

        loadRecords();
    }, []);

    const statCards = [
        {
            id: "all" as const,
            title: "Total Records",
            value: stats.totalRecords,
            description: "All your dental records",
            icon: FileText,
            iconColor: "text-blue-700",
            iconBg: "bg-blue-50",
        },
        {
            id: "diagnostics" as const,
            title: "Diagnostic Images",
            value: stats.diagnosticImages,
            description: "X-Rays and CBCT scans",
            icon: ImageIcon,
            iconColor: "text-teal-700",
            iconBg: "bg-teal-50",
        },
        {
            id: "treatment" as const,
            title: "Treatment Plans",
            value: stats.treatmentPlans,
            description: "Your treatment progress",
            icon: Activity,
            iconColor: "text-emerald-700",
            iconBg: "bg-emerald-50",
        },
    ];

    return (
        <div className="space-y-7">
            <PageHeading
                title="Medical Records"
                description="View your dental health records, tooth chart, and diagnostic images."
            />

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {statCards.map((card) => {
                    const Icon = card.icon;
                    const isActive = activeFilter === card.id;

                    return (
                        <button
                            key={card.id}
                            type="button"
                            onClick={() => setActiveFilter(card.id)}
                            aria-pressed={isActive}
                            className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${isActive
                                ? "border-teal-600 bg-teal-50/50 shadow-md shadow-teal-900/5"
                                : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-lg hover:shadow-slate-900/5"
                                }`}
                        >
                            <div className="flex items-start justify-between">
                                <div
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}
                                >
                                    <Icon
                                        size={21}
                                        className={card.iconColor}
                                    />
                                </div>

                                <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${isActive
                                        ? "bg-teal-600 text-white"
                                        : "bg-slate-50 text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-700"
                                        }`}
                                >
                                    <ArrowUpRight size={17} />
                                </div>
                            </div>

                            <div className="mt-5">
                                <p className="text-sm font-medium text-slate-500">
                                    {card.title}
                                </p>

                                <h3 className="mt-1 text-3xl font-bold tracking-tight text-[#0F2942]">
                                    {loading ? "—" : card.value}
                                </h3>

                                <p className="mt-2 text-xs text-slate-400">
                                    {card.description}
                                </p>
                            </div>

                            {isActive && (
                                <div className="absolute bottom-0 left-0 h-1 w-full bg-teal-600" />
                            )}
                        </button>
                    );
                })}
            </div>
            {activeFilter === "all" && (
                <Panel>
                    <div className="p-5 sm:p-6">
                        <div className="mb-5">
                            <h2 className="text-lg font-bold text-[#0F2942]">
                                Dental Odontogram
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Your current dental condition and tooth treatment
                                overview.
                            </p>
                        </div>

                        {loading ? (
                            <p className="py-8 text-center text-sm text-slate-500">
                                Loading tooth chart...
                            </p>
                        ) : (
                            <Odontogram teeth={teeth} />
                        )}

                        <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded bg-emerald-500" />
                                Healthy
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded bg-amber-400" />
                                Treated
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded bg-red-500" />
                                Needs Attention
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded bg-slate-300" />
                                Missing
                            </span>
                        </div>
                    </div>
                </Panel>
            )}
            {(activeFilter === "all" || activeFilter === "diagnostics") && (
                <Panel>
                    <div className="p-5 sm:p-6">
                        <h2 className="mb-5 text-lg font-bold text-[#0F2942]">
                            Diagnostic Records
                        </h2>

                        {loading ? (
                            <p className="py-6 text-center text-sm text-slate-500">
                                Loading diagnostic records...
                            </p>
                        ) : records.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
                                <ImageIcon
                                    className="mx-auto mb-3 text-slate-400"
                                    size={28}
                                />
                                <p className="text-sm font-medium text-[#0F2942]">
                                    No diagnostic records available
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Your X-rays and CBCT records will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {records.map((record) => (
                                    <div
                                        key={record.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            {record.signedUrl &&
                                            record.mimeType !== "application/pdf" ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={record.signedUrl}
                                                    alt={record.title}
                                                    className="h-12 w-16 rounded-lg border border-slate-200 object-cover"
                                                />
                                            ) : (
                                                <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
                                                    <FileText size={20} />
                                                </div>
                                            )}

                                            <div>
                                                <h3 className="font-semibold text-[#0F2942]">
                                                    {record.title}
                                                </h3>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {formatDate(record.recordedAt)}
                                                    {" · "}
                                                    {record.uploadedBy?.name ??
                                                        "Clinic"}
                                                </p>

                                                {record.description && (
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {record.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                                                {record.recordType === "XRay"
                                                    ? "Periapical X-Ray"
                                                    : record.recordType === "CBCT"
                                                      ? "OPG / CBCT Scan"
                                                      : record.recordType === "ClinicalReport"
                                                        ? "Intraoral Photo"
                                                        : record.recordType}
                                            </span>
                                            {record.signedUrl && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedDiagnostic(record)
                                                    }
                                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
                                                >
                                                    <ImageIcon size={14} />
                                                    Inspect / PDF
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </Panel>
            )}
            {(activeFilter === "all" || activeFilter === "treatment") && (
                <Panel>
                    <div className="p-5 sm:p-6">
                        <h2 className="mb-5 text-lg font-bold text-[#0F2942]">
                            Treatment Plan Tracker
                        </h2>

                        {loading ? (
                            <p className="py-6 text-center text-sm text-slate-500">
                                Loading treatment plans...
                            </p>
                        ) : treatmentPlans.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
                                <Activity
                                    className="mx-auto mb-3 text-slate-400"
                                    size={28}
                                />
                                <p className="text-sm font-medium text-[#0F2942]">
                                    No treatment plans available
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Your treatment plans and visit progress will
                                    appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {treatmentPlans.map((plan) => {
                                    const progress =
                                        plan.progress.totalItems > 0
                                            ? Math.round(
                                                (plan.progress.completedItems /
                                                    plan.progress.totalItems) *
                                                100
                                            )
                                            : 0;

                                    return (
                                        <div
                                            key={plan.id}
                                            className="rounded-xl border border-slate-200 p-4"
                                        >
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="font-semibold text-[#0F2942]">
                                                        {plan.title}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {formatDoctorName(plan.dentist.name)}
                                                    </p>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-2.5">
                                                    <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
                                                        {formatPlanStatus(plan.status)}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setSelectedPlan(plan)
                                                        }
                                                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
                                                    >
                                                        View Details
                                                        <ArrowUpRight size={13} />
                                                    </button>
                                                </div>
                                            </div>

                                            {plan.diagnosis && (
                                                <p className="mt-3 text-sm text-slate-600">
                                                    <span className="font-semibold text-[#0F2942]">
                                                        Diagnosis:
                                                    </span>{" "}
                                                    {plan.diagnosis}
                                                </p>
                                            )}

                                            {plan.items.length > 0 && (
                                                <div className="mt-2.5 flex flex-wrap gap-2">
                                                    {plan.items.map((item) => (
                                                        <span
                                                            key={item.id}
                                                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                                                        >
                                                            {item.procedureName}
                                                            <span className="text-[10px] text-slate-400">
                                                                ({item.status})
                                                            </span>
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="mt-4">
                                                <div className="mb-2 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
                                                    <span>
                                                        {plan.progress.completedItems}{" "}
                                                        of{" "}
                                                        {plan.progress.totalItems}{" "}
                                                        procedures completed
                                                    </span>

                                                    <span>{progress}%</span>
                                                </div>

                                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                                    <div
                                                        className="h-full rounded-full bg-teal-600 transition-all"
                                                        style={{
                                                            width: `${progress}%`,
                                                        }}
                                                    />
                                                </div>

                                                <p className="mt-2 text-xs text-slate-500">
                                                    {plan.progress.completedVisits}{" "}
                                                    of{" "}
                                                    {plan.progress.totalVisits}{" "}
                                                    visits completed
                                                </p>
                                            </div>

                                            <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                                                <span>
                                                    Consent: {plan.consentStatus}
                                                </span>

                                                <span>
                                                    Total:{" "}
                                                    {formatCurrency(plan.totalCost)}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </Panel>
            )}
            {selectedDiagnostic && (
                <DiagnosticImageViewer
                    record={selectedDiagnostic}
                    onClose={() => setSelectedDiagnostic(null)}
                />
            )}
            {selectedPlan && (
                <TreatmentPlanDetailModal
                    plan={selectedPlan}
                    onClose={() => setSelectedPlan(null)}
                />
            )}
        </div>
    );
}