"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
    createMedicine,
    createPrescription,
    deletePrescription,
    downloadPrescriptionPdf,
    getPatientPrescriptions,
    issuePrescription,
    searchMedicines,
    updatePrescription,
} from "@/services/doctorPlans";

import type {
    DoctorPatient,
    Medicine,
    PrescriptionInput,
    PrescriptionItemInput,
    PrescriptionRecord,
} from "@/types/doctorPlans";

import PrescriptionForm from "./prescription/PrescriptionForm";
import PrescriptionHistory from "./prescription/PrescriptionHistory";

import {
    emptyMedicine,
    getPrescriptionItems,
    isDraftPrescription,
    medicineToPrescriptionItem,
} from "./prescription/prescription.utils";

import type { NewMedicineInput } from "./prescription/MedicineForm";

interface Props {
    patient: DoctorPatient;
}

const initialNewMedicine: NewMedicineInput = {
    name: "",
    genericName: "",
    category: "Analgesic",
    strength: "",
    dosageForm: "",
    instructions: "",
};

export default function PrescriptionWorkspace({ patient }: Props) {
    // Prescription form state
    const [title, setTitle] = useState("");
    const [diagnosis, setDiagnosis] = useState("");
    const [notes, setNotes] = useState("");
    const [items, setItems] = useState<PrescriptionItemInput[]>([]);

    // Medicine search state
    const [query, setQuery] = useState("");
    const [medicines, setMedicines] = useState<Medicine[]>([]);

    // Prescription history state
    const [records, setRecords] = useState<PrescriptionRecord[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [viewingId, setViewingId] = useState<string | null>(null);

    // Loading states
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [searching, setSearching] = useState(false);
    const [actionId, setActionId] = useState<string | null>(null);

    // Formulary medicine state
    const [showMedicineForm, setShowMedicineForm] = useState(false);
    const [medicineSaving, setMedicineSaving] = useState(false);
    const [newMedicine, setNewMedicine] =
        useState<NewMedicineInput>(initialNewMedicine);

    // ----------------------------------------
    // Load prescription history
    // ----------------------------------------

    const loadHistory = useCallback(async () => {
        setLoading(true);

        try {
            const result = await getPatientPrescriptions(patient.id);
            setRecords(Array.isArray(result) ? result : []);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not load prescription history",
            );
        } finally {
            setLoading(false);
        }
    }, [patient.id]);

    useEffect(() => {
        void loadHistory();
    }, [loadHistory]);

    // ----------------------------------------
    // Reset form
    // ----------------------------------------

    const resetForm = () => {
        setEditingId(null);
        setTitle("");
        setDiagnosis("");
        setNotes("");
        setItems([]);
        setQuery("");
        setMedicines([]);
    };

    // ----------------------------------------
    // Medicine search
    // ----------------------------------------

    const search = async () => {
        if (!query.trim()) return;

        setSearching(true);

        try {
            const result = await searchMedicines(query.trim());
            setMedicines(Array.isArray(result) ? result : []);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Medicine search failed",
            );
        } finally {
            setSearching(false);
        }
    };

    const addMedicine = (medicine: Medicine) => {
        setItems((current) => [
            ...current,
            medicineToPrescriptionItem(medicine),
        ]);

        setMedicines([]);
        setQuery("");
    };

    const addCustomMedicine = () => {
        const name = query.trim();

        if (!name) {
            toast.error("Enter a medicine name first.");
            return;
        }

        setItems((current) => [
            ...current,
            {
                ...emptyMedicine(),
                medicineName: name,
            },
        ]);

        setQuery("");
        setMedicines([]);
    };

    // ----------------------------------------
    // Prescription item changes
    // ----------------------------------------

    const updateItem = (
        index: number,
        field: keyof PrescriptionItemInput,
        value: string,
    ) => {
        setItems((current) =>
            current.map((item, itemIndex) =>
                itemIndex === index
                    ? { ...item, [field]: value }
                    : item,
            ),
        );
    };

    const removeItem = (index: number) => {
        setItems((current) =>
            current.filter((_, itemIndex) => itemIndex !== index),
        );
    };

    // ----------------------------------------
    // Edit prescription
    // ----------------------------------------

    const editPrescription = (record: PrescriptionRecord) => {
        if (!isDraftPrescription(record)) {
            toast.error("Only draft prescriptions can be edited.");
            return;
        }

        setEditingId(record.id);
        setTitle(record.title);
        setDiagnosis(record.diagnosis ?? "");
        setNotes(record.notes ?? "");
        setItems(getPrescriptionItems(record));

        setViewingId(null);

        document.getElementById("prescription-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    // ----------------------------------------
    // Save prescription
    // ----------------------------------------

    const savePrescription = async () => {
        if (!title.trim()) {
            toast.error("Prescription title is required.");
            return;
        }

        if (!items.length) {
            toast.error("Add at least one medicine.");
            return;
        }

        const incomplete = items.some(
            (item) =>
                !item.medicineName.trim() ||
                !item.dosage.trim() ||
                !item.frequency.trim() ||
                !item.duration.trim(),
        );

        if (incomplete) {
            toast.error(
                "Complete medicine, dosage, frequency and duration for every item.",
            );
            return;
        }

        const payload: PrescriptionInput = {
            patientId: patient.id,
            title: title.trim(),
            diagnosis: diagnosis.trim(),
            notes: notes.trim(),
            items: items.map((item) => ({
                ...item,
                medicineName: item.medicineName.trim(),
                strength: item.strength?.trim() ?? "",
                dosage: item.dosage.trim(),
                frequency: item.frequency.trim(),
                duration: item.duration.trim(),
                quantity: item.quantity?.trim() ?? "",
                instructions: item.instructions?.trim() ?? "",
            })),
        };

        setSaving(true);

        try {
            if (editingId) {
                await updatePrescription(editingId, payload);
                toast.success("Prescription draft updated.");
            } else {
                await createPrescription(payload);
                toast.success("Prescription draft created.");
            }

            resetForm();
            await loadHistory();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not save prescription",
            );
        } finally {
            setSaving(false);
        }
    };

    // ----------------------------------------
    // Delete prescription
    // ----------------------------------------

    const removePrescription = async (id: string) => {
        const record = records.find((item) => item.id === id);

        if (record && !isDraftPrescription(record)) {
            toast.error("Only draft prescriptions can be deleted.");
            return;
        }

        if (!window.confirm(
            "Delete this draft prescription permanently?",
        )) {
            return;
        }

        setActionId(id);

        try {
            await deletePrescription(id);

            if (editingId === id) {
                resetForm();
            }

            if (viewingId === id) {
                setViewingId(null);
            }

            toast.success("Prescription deleted.");
            await loadHistory();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not delete prescription",
            );
        } finally {
            setActionId(null);
        }
    };

    // ----------------------------------------
    // Issue prescription
    // ----------------------------------------

    const issue = async (id: string) => {
        if (!window.confirm(
            "Issue this prescription? Issued prescriptions cannot be edited or deleted.",
        )) {
            return;
        }

        setActionId(id);

        try {
            await issuePrescription(id);

            toast.success("Prescription issued successfully.");
            await loadHistory();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not issue prescription",
            );
        } finally {
            setActionId(null);
        }
    };

    // ----------------------------------------
    // Download prescription PDF
    // ----------------------------------------

    const downloadPdf = async (id: string) => {
        setActionId(id);

        try {
            await downloadPrescriptionPdf(id);
            toast.success("Prescription PDF downloaded.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "PDF download failed",
            );
        } finally {
            setActionId(null);
        }
    };

    // ----------------------------------------
    // Add medicine to formulary
    // ----------------------------------------

    const saveNewMedicine = async () => {
        if (!newMedicine.name.trim()) {
            toast.error("Medicine name is required.");
            return;
        }

        setMedicineSaving(true);

        try {
            const medicine = await createMedicine({
                ...newMedicine,
                name: newMedicine.name.trim(),
                genericName: newMedicine.genericName.trim(),
                strength: newMedicine.strength.trim(),
                dosageForm: newMedicine.dosageForm.trim(),
                instructions: newMedicine.instructions.trim(),
            });

            addMedicine(medicine);

            setNewMedicine(initialNewMedicine);
            setShowMedicineForm(false);

            toast.success("Medicine added to formulary.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not add medicine",
            );
        } finally {
            setMedicineSaving(false);
        }
    };

    // ----------------------------------------
    // View prescription
    // ----------------------------------------

    const toggleView = (record: PrescriptionRecord) => {
        setViewingId((current) =>
            current === record.id ? null : record.id,
        );
    };

    // ----------------------------------------
    // Render
    // ----------------------------------------

    return (
        <div className="space-y-6">
            <PrescriptionForm
                title={title}
                diagnosis={diagnosis}
                notes={notes}
                query={query}
                medicines={medicines}
                items={items}
                searching={searching}
                saving={saving}
                editing={Boolean(editingId)}
                showMedicineForm={showMedicineForm}
                newMedicine={newMedicine}
                medicineSaving={medicineSaving}
                onTitleChange={setTitle}
                onDiagnosisChange={setDiagnosis}
                onNotesChange={setNotes}
                onQueryChange={setQuery}
                onSearch={() => void search()}
                onAddCustom={addCustomMedicine}
                onSelectMedicine={addMedicine}
                onToggleMedicineForm={() =>
                    setShowMedicineForm((current) => !current)
                }
                onNewMedicineChange={setNewMedicine}
                onSaveMedicine={() => void saveNewMedicine()}
                onCloseMedicineForm={() => setShowMedicineForm(false)}
                onItemChange={updateItem}
                onRemoveItem={removeItem}
                onSave={() => void savePrescription()}
                onCancelEdit={resetForm}
            />

            <PrescriptionHistory
                patientName={patient.name}
                records={records}
                loading={loading}
                actionId={actionId}
                viewingId={viewingId}
                onRefresh={() => void loadHistory()}
                onView={toggleView}
                onEdit={editPrescription}
                onDelete={(id) => void removePrescription(id)}
                onIssue={(id) => void issue(id)}
                onDownload={(id) => void downloadPdf(id)}
            />
        </div>
    );
}