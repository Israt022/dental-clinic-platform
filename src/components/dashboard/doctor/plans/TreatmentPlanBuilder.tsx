
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
    createTreatmentPlan,
    getPatientTreatmentPlans,
    getTreatmentServices,
    getTreatmentPlan,
    updateTreatmentPlan,
    deleteTreatmentPlan,
    sendTreatmentPlan,
} from "@/services/doctorPlans";

import type {
    DoctorPatient,
    TreatmentPlan,
    TreatmentPlanInput,
    TreatmentPlanItemInput,
    TreatmentService,
} from "@/types/doctorPlans";

import TreatmentPlanForm from "./treatment-plans/TreatmentPlanForm";
import TreatmentPlanHistory from "./treatment-plans/TreatmentPlanHistory";

import {
    extractPlan,
    extractPlans,
    extractServices,
    normalizeStatus,
} from "./treatment-plans/treatmentPlan.utils";
interface Props {
    patient: DoctorPatient;
}

const emptyItem = (): TreatmentPlanItemInput => ({
    serviceId: "",
    procedureName: "",
    toothNumber: null,
    surface: null,
    visitNumber: 1,
    price: 0,
    notes: "",
});

export default function TreatmentPlanBuilder({ patient }: Props) {
    const [services, setServices] = useState<TreatmentService[]>([]);
    const [plans, setPlans] = useState<TreatmentPlan[]>([]);
    const [items, setItems] = useState<TreatmentPlanItemInput[]>([]);

    const [title, setTitle] = useState("");
    const [diagnosis, setDiagnosis] = useState("");
    const [notes, setNotes] = useState("");

    const [editingId, setEditingId] = useState<string | null>(null);
    const [viewingId, setViewingId] = useState<string | null>(null);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [actionId, setActionId] = useState<string | null>(null);

    // Load CMS services and patient's treatment plans.
    const load = useCallback(async () => {
        setLoading(true);

        try {
            const [serviceResponse, planResponse] = await Promise.all([
                getTreatmentServices(),
                getPatientTreatmentPlans(patient.id),
            ]);

            setServices(extractServices(serviceResponse));
            setPlans(extractPlans(planResponse));
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not load treatment data.",
            );
        } finally {
            setLoading(false);
        }
    }, [patient.id]);

    useEffect(() => {
        void load();
    }, [load]);

    const total = useMemo(
        () =>
            items.reduce(
                (sum, item) => sum + Number(item.price || 0),
                0,
            ),
        [items],
    );

    const resetForm = () => {
        setEditingId(null);
        setTitle("");
        setDiagnosis("");
        setNotes("");
        setItems([]);
    };

    const updateItem = (
        index: number,
        field: keyof TreatmentPlanItemInput,
        value: string | number | null,
    ) => {
        setItems((current) =>
            current.map((item, itemIndex) => {
                if (itemIndex !== index) return item;

                if (field === "serviceId") {
                    const service = services.find(
                        (entry) => entry.id === value,
                    );

                    return {
                        ...item,
                        serviceId: String(value),
                        procedureName: service?.name ?? "",
                        price: Number(service?.basePrice ?? 0),
                    };
                }

                return {
                    ...item,
                    [field]: value,
                };
            }),
        );
    };

    // Load a plan and populate the form for editing.
    const editPlan = async (id: string) => {
        if (!id) {
            toast.error("Treatment plan ID is missing.");
            return;
        }

        setActionId(id);

        try {
            const response = await getTreatmentPlan(id);
            const plan = extractPlan(response);
            const status = normalizeStatus(plan.status);

            if (status !== "DRAFT") {
                toast.error("Only draft treatment plans can be edited.");
                return;
            }

            setEditingId(plan.id);
            setTitle(plan.title ?? "");
            setDiagnosis(plan.diagnosis ?? "");
            setNotes(plan.notes ?? "");

            setItems(
                (Array.isArray(plan.items) ? plan.items : []).map((item) => ({
                    serviceId: item.serviceId ?? "",
                    procedureName: item.procedureName ?? "",
                    toothNumber: item.toothNumber ?? null,
                    surface: item.surface ?? null,
                    visitNumber: item.visitNumber ?? 1,
                    price: Number(item.price ?? 0),
                    notes: item.notes ?? "",
                })),
            );

            document
                .getElementById("treatment-plan-form")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not load treatment plan.",
            );
        } finally {
            setActionId(null);
        }
    };

    // View or hide treatment plan details.
    const viewPlan = async (id: string) => {
        if (!id) {
            toast.error("Treatment plan ID is missing.");
            return;
        }

        if (viewingId === id) {
            setViewingId(null);
            return;
        }

        setActionId(id);

        try {
            const response = await getTreatmentPlan(id);
            const plan = extractPlan(response);

            setPlans((current) =>
                current.map((entry) =>
                    entry.id === id ? plan : entry,
                ),
            );

            setViewingId(id);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not load treatment plan details.",
            );
        } finally {
            setActionId(null);
        }
    };

    // Create or update a treatment plan.
    const save = async () => {
        if (!title.trim() || !items.length) {
            toast.error(
                "Plan title and at least one procedure are required.",
            );
            return;
        }

        if (
            items.some(
                (item) =>
                    !item.serviceId ||
                    !item.procedureName.trim(),
            )
        ) {
            toast.error(
                "Select a clinic service for every procedure.",
            );
            return;
        }

        const payload: TreatmentPlanInput = {
            patientId: patient.id,
            title: title.trim(),
            diagnosis: diagnosis.trim(),
            notes: notes.trim(),
            items,
        };

        setSaving(true);

        try {
            if (editingId) {
                await updateTreatmentPlan(editingId, payload);
                toast.success("Treatment plan updated.");
            } else {
                await createTreatmentPlan(payload);
                toast.success("Treatment plan draft created.");
            }

            resetForm();
            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not save treatment plan.",
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete a draft treatment plan.
    const removePlan = async (id: string) => {
        if (!id) {
            toast.error("Treatment plan ID is missing.");
            return;
        }

        if (
            !window.confirm(
                "Delete this draft treatment plan permanently?",
            )
        ) {
            return;
        }

        setActionId(id);

        try {
            await deleteTreatmentPlan(id);

            if (editingId === id) resetForm();
            if (viewingId === id) setViewingId(null);

            toast.success("Treatment plan deleted.");
            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not delete treatment plan.",
            );
        } finally {
            setActionId(null);
        }
    };

    // Send a draft plan for patient consent.
    const send = async (id: string) => {
        if (!id) {
            toast.error("Treatment plan ID is missing.");
            return;
        }

        if (
            !window.confirm(
                "Send this treatment plan to the patient for consent?",
            )
        ) {
            return;
        }

        setActionId(id);

        try {
            await sendTreatmentPlan(id);

            toast.success(
                "Treatment plan sent for patient consent.",
            );

            await load();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not send treatment plan.",
            );
        } finally {
            setActionId(null);
        }
    };

    return (
        <div className="space-y-6">
            <TreatmentPlanForm
                patientName={patient.name}
                services={services}
                items={items}
                title={title}
                diagnosis={diagnosis}
                notes={notes}
                total={total}
                editing={Boolean(editingId)}
                saving={saving}
                onTitleChange={setTitle}
                onDiagnosisChange={setDiagnosis}
                onNotesChange={setNotes}
                onAddItem={() =>
                    setItems((current) => [...current, emptyItem()])
                }
                onRemoveItem={(index) =>
                    setItems((current) =>
                        current.filter(
                            (_, itemIndex) => itemIndex !== index,
                        ),
                    )
                }
                onUpdateItem={updateItem}
                onCancelEdit={resetForm}
                onSave={() => void save()}
            />

            <TreatmentPlanHistory
                patientName={patient.name}
                plans={plans}
                loading={loading}
                viewingId={viewingId}
                actionId={actionId}
                onRefresh={() => void load()}
                onView={(id) => void viewPlan(id)}
                onEdit={(id) => void editPlan(id)}
                onDelete={(id) => void removePlan(id)}
                onSend={(id) => void send(id)}
            />
        </div>
    );
}
