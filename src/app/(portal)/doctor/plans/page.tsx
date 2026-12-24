"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, UserRound, X, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import PlansHeader from "@/components/dashboard/doctor/plans/PlansHeader";
import PlansTabs, { type PlansTab } from "@/components/dashboard/doctor/plans/PlansTabs";
import TreatmentPlanBuilder from "@/components/dashboard/doctor/plans/TreatmentPlanBuilder";
import PrescriptionWorkspace from "@/components/dashboard/doctor/plans/PrescriptionWorkspace";
import PostOpWorkspace from "@/components/dashboard/doctor/plans/PostOpWorkspace";

import { getDoctorPatients } from "@/services/doctorPlans";
import type { DoctorPatient } from "@/types/doctorPlans";

export default function DoctorPlansPage() {
    const searchParams = useSearchParams();
    const initialPatientId = searchParams.get("patientId") ?? "";

    const [patients, setPatients] = useState<DoctorPatient[]>([]);
    const [selectedPatient, setSelectedPatient] = useState<DoctorPatient | null>(null);
    const [search, setSearch] = useState("");
    const [activeTab, setActiveTab] = useState<PlansTab>("plans");
    const [loading, setLoading] = useState(true);

    const loadPatients = useCallback(async () => {
        setLoading(true);
        try {
            const result = await getDoctorPatients();

            const response = result as any;

            const patientList = Array.isArray(response)
                ? response
                : Array.isArray(response?.data)
                    ? response.data
                    : Array.isArray(response?.patients)
                        ? response.patients
                        : Array.isArray(response?.data?.patients)
                            ? response.data.patients
                            : [];

            setPatients(patientList);

            if (initialPatientId) {
                const match = patientList.find(
                    (patient: DoctorPatient) => patient.id === initialPatientId
                );
                if (match) setSelectedPatient(match);
                else toast.error("The requested patient is not available.");
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not load patients");
        } finally {
            setLoading(false);
        }
    }, [initialPatientId]);

    useEffect(() => {
        void loadPatients();
    }, [loadPatients]);

    const filteredPatients = useMemo(() => {
        const safePatients = Array.isArray(patients) ? patients : [];
        const searchValue = search.trim().toLowerCase();

        return safePatients
            .filter((patient) => {
                return (
                    patient.name?.toLowerCase().includes(searchValue) ||
                    patient.email?.toLowerCase().includes(searchValue) ||
                    patient.phone?.includes(searchValue)
                );
            })
            .slice(0, 10);
    }, [patients, search]);
    return (
        <div className="space-y-6">
            <PlansHeader />

            <section className="rounded-2xl border border-border-clinical bg-white p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-navy">Patient Context</h2>
                        <p className="mt-1 text-xs text-navy-muted">
                            Select a patient once to manage plans, prescriptions and post-op care.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => void loadPatients()}
                        disabled={loading}
                        className="rounded-lg border border-border-clinical p-2 text-navy-muted hover:text-teal disabled:opacity-50"
                        aria-label="Refresh patients"
                    >
                        <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
                    </button>
                </div>

                {selectedPatient ? (
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-teal/30 bg-teal/5 p-4 sm:flex-row sm:items-center">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                                <UserRound className="size-5" />
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-navy">{selectedPatient.name}</p>
                                <p className="mt-1 truncate text-xs text-navy-muted">
                                    {[selectedPatient.phone, selectedPatient.email].filter(Boolean).join(" · ")}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSelectedPatient(null)}
                            className="flex items-center justify-center gap-2 rounded-lg border border-border-clinical bg-white px-3 py-2 text-xs font-semibold text-navy"
                        >
                            <X className="size-4" /> Change patient
                        </button>
                    </div>
                ) : (
                    <div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search patient by name, phone or email..."
                                className="w-full rounded-xl border border-border-clinical py-3 pl-10 pr-3 text-sm text-navy outline-none focus:border-teal"
                            />
                        </div>

                        <div className="mt-3 divide-y divide-border-clinical overflow-hidden rounded-xl border border-border-clinical">
                            {filteredPatients.map((patient) => (
                                <button
                                    key={patient.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedPatient(patient);
                                        setSearch("");
                                    }}
                                    className="flex w-full items-center justify-between gap-3 p-3 text-left hover:bg-teal/5"
                                >
                                    <span className="min-w-0">
                                        <span className="block truncate text-sm font-semibold text-navy">{patient.name}</span>
                                        <span className="mt-1 block truncate text-xs text-navy-muted">
                                            {[patient.phone, patient.email].filter(Boolean).join(" · ")}
                                        </span>
                                    </span>
                                    <span className="shrink-0 text-xs font-semibold text-teal">Select</span>
                                </button>
                            ))}

                            {!loading && !filteredPatients.length && (
                                <p className="p-5 text-center text-xs text-navy-muted">
                                    No matching patients found.
                                </p>
                            )}
                            {loading && (
                                <p className="p-5 text-center text-xs text-navy-muted">Loading patients...</p>
                            )}
                        </div>
                    </div>
                )}
            </section>

            <PlansTabs activeTab={activeTab} onChange={setActiveTab} />

            {!selectedPatient ? (
                <div className="rounded-2xl border border-dashed border-border-clinical bg-white p-10 text-center">
                    <UserRound className="mx-auto size-8 text-navy-muted" />
                    <p className="mt-3 font-semibold text-navy">Select a patient to continue</p>
                    <p className="mt-1 text-xs text-navy-muted">
                        All P24 sections use the same selected patient.
                    </p>
                </div>
            ) : (
                <>
                    {activeTab === "plans" && (
                        <TreatmentPlanBuilder patient={selectedPatient} />
                    )}
                    {activeTab === "prescriptions" && (
                        <PrescriptionWorkspace patient={selectedPatient} />
                    )}
                    {activeTab === "post-op" && (
                        <PostOpWorkspace patient={selectedPatient} />
                    )}
                </>
            )}
        </div>
    );
}