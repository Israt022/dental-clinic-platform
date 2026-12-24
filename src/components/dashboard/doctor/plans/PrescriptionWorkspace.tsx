
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Plus, Search, Trash2, FilePlus2, Download, Pencil,
    RefreshCw, X, Send, Eye,
} from "lucide-react";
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

interface Props {
    patient: DoctorPatient;
}

const emptyMedicine = (): PrescriptionItemInput => ({
    medicineName: "",
    strength: "",
    dosage: "",
    frequency: "",
    duration: "",
    quantity: "",
    instructions: "",
});

export default function PrescriptionWorkspace({ patient }: Props) {
    const [title, setTitle] = useState("");
    const [diagnosis, setDiagnosis] = useState("");
    const [notes, setNotes] = useState("");
    const [query, setQuery] = useState("");
    const [medicines, setMedicines] = useState<Medicine[]>([]);
    const [items, setItems] = useState<PrescriptionItemInput[]>([]);
    const [records, setRecords] = useState<PrescriptionRecord[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [viewingId, setViewingId] = useState<string | null>(null);
    const [searching, setSearching] = useState(false);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(false);
    const [actionId, setActionId] = useState<string | null>(null);
    const [showMedicineForm, setShowMedicineForm] = useState(false);
    const [medicineSaving, setMedicineSaving] = useState(false);

    const [newMedicine, setNewMedicine] = useState({
        name: "",
        genericName: "",
        category: "Analgesic",
        strength: "",
        dosageForm: "",
        instructions: "",
    });

    const loadHistory = useCallback(async () => {
        setLoading(true);
        try {
            const result = await getPatientPrescriptions(patient.id);
            setRecords(Array.isArray(result) ? result : []);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not load prescription history");
        } finally {
            setLoading(false);
        }
    }, [patient.id]);

    useEffect(() => {
        void loadHistory();
    }, [loadHistory]);

    const search = async () => {
        if (!query.trim()) return;

        setSearching(true);
        try {
            const result = await searchMedicines(query.trim());
            setMedicines(Array.isArray(result) ? result : []);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Medicine search failed");
        } finally {
            setSearching(false);
        }
    };

    const addMedicine = (medicine: Medicine) => {
        setItems((current) => [
            ...current,
            {
                ...emptyMedicine(),
                medicineId: medicine.id,
                medicineName: medicine.name,
                strength: medicine.strength ?? "",
            },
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
            { ...emptyMedicine(), medicineName: name },
        ]);
        setQuery("");
        setMedicines([]);
    };

    const updateItem = (
        index: number,
        field: keyof PrescriptionItemInput,
        value: string,
    ) => {
        setItems((current) => current.map((item, i) =>
            i === index ? { ...item, [field]: value } : item,
        ));
    };

    const reset = () => {
        setEditingId(null);
        setTitle("");
        setDiagnosis("");
        setNotes("");
        setItems([]);
    };

    const edit = (record: PrescriptionRecord) => {
        if (record.status !== "DRAFT") {
            toast.error("Only draft prescriptions can be edited.");
            return;
        }

        setEditingId(record.id);
        setTitle(record.title);
        setDiagnosis(record.diagnosis ?? "");
        setNotes(record.notes ?? "");
        setItems((Array.isArray(record.items) ? record.items : []).map((item) => ({
            ...item,
        })));

        document.getElementById("prescription-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const view = (record: PrescriptionRecord) => {
        setViewingId((current) => current === record.id ? null : record.id);
    };

    const save = async () => {
        if (!title.trim() || !items.length) {
            toast.error("Prescription title and at least one medicine are required.");
            return;
        }

        if (items.some((item) =>
            !item.medicineName.trim() ||
            !item.dosage.trim() ||
            !item.frequency.trim() ||
            !item.duration.trim()
        )) {
            toast.error("Complete medicine, dosage, frequency and duration for every item.");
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

            reset();
            await loadHistory();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not save prescription");
        } finally {
            setSaving(false);
        }
    };

    const remove = async (id: string) => {
        if (!window.confirm("Delete this draft prescription permanently?")) return;

        setActionId(id);
        try {
            await deletePrescription(id);
            if (editingId === id) reset();
            if (viewingId === id) setViewingId(null);
            toast.success("Prescription deleted.");
            await loadHistory();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not delete prescription");
        } finally {
            setActionId(null);
        }
    };

    const issue = async (id: string) => {
        if (!window.confirm("Issue this prescription? Issued prescriptions cannot be edited or deleted.")) return;

        setActionId(id);
        try {
            await issuePrescription(id);
            toast.success("Prescription issued.");
            await loadHistory();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not issue prescription");
        } finally {
            setActionId(null);
        }
    };

    const downloadPdf = async (id: string) => {
        setActionId(id);
        try {
            await downloadPrescriptionPdf(id);
            toast.success("Prescription PDF downloaded.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "PDF download failed");
        } finally {
            setActionId(null);
        }
    };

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
            setNewMedicine({
                name: "",
                genericName: "",
                category: "Analgesic",
                strength: "",
                dosageForm: "",
                instructions: "",
            });
            setShowMedicineForm(false);
            toast.success("Medicine added to formulary.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not add medicine");
        } finally {
            setMedicineSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <section id="prescription-form" className="scroll-mt-6 rounded-2xl border border-border-clinical bg-white p-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-navy">
                            {editingId ? "Edit Prescription Draft" : "Digital Prescription Writer"}
                        </h2>
                        <p className="mt-1 text-xs text-navy-muted">
                            Patient: {patient.name} · Search the formulary or add a custom medicine.
                        </p>
                    </div>
                    {editingId && (
                        <button type="button" onClick={reset} className="flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy">
                            <X className="size-4" /> Cancel edit
                        </button>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Prescription Title" value={title} onChange={setTitle} placeholder="e.g. Post Extraction Medication" />
                    <Field label="Diagnosis" value={diagnosis} onChange={setDiagnosis} placeholder="Diagnosis" />
                </div>

                <div className="mt-5">
                    <label className="mb-1.5 block text-xs font-semibold text-navy-muted">
                        Search Dental Formulary
                    </label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    void search();
                                }
                            }}
                            placeholder="Medicine name or generic name..."
                            className="min-w-0 flex-1 rounded-xl border border-border-clinical px-3 py-2.5 text-sm outline-none focus:border-teal"
                        />
                        <button type="button" onClick={() => void search()} disabled={searching} className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50">
                            <Search className="size-4" /> {searching ? "Searching..." : "Search"}
                        </button>
                        <button type="button" onClick={addCustomMedicine} disabled={!query.trim()} className="flex items-center justify-center gap-2 rounded-xl border border-teal px-4 py-2.5 text-xs font-semibold text-teal disabled:opacity-50">
                            <Plus className="size-4" /> Use Custom
                        </button>
                        <button type="button" onClick={() => setShowMedicineForm((value) => !value)} className="flex items-center justify-center gap-2 rounded-xl border border-border-clinical px-4 py-2.5 text-xs font-semibold text-navy">
                            <Plus className="size-4" /> Add to Formulary
                        </button>
                    </div>

                    {medicines.length > 0 && (
                        <div className="mt-2 divide-y divide-border-clinical rounded-xl border border-border-clinical">
                            {medicines.map((medicine) => (
                                <button key={medicine.id} type="button" onClick={() => addMedicine(medicine)} className="flex w-full items-center justify-between gap-3 p-3 text-left hover:bg-teal/5">
                                    <span>
                                        <span className="block text-sm font-semibold text-navy">{medicine.name}</span>
                                        <span className="text-xs text-navy-muted">
                                            {[medicine.genericName, medicine.strength, medicine.dosageForm].filter(Boolean).join(" · ")}
                                        </span>
                                    </span>
                                    <Plus className="size-4 shrink-0 text-teal" />
                                </button>
                            ))}
                        </div>
                    )}

                    {showMedicineForm && (
                        <div className="mt-3 rounded-xl border border-border-clinical bg-slate-50 p-4">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-bold text-navy">Add New Formulary Medicine</h3>
                                <button type="button" onClick={() => setShowMedicineForm(false)} className="text-navy-muted"><X className="size-4" /></button>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <Field label="Medicine Name *" value={newMedicine.name} onChange={(value) => setNewMedicine((prev) => ({ ...prev, name: value }))} />
                                <Field label="Generic Name" value={newMedicine.genericName} onChange={(value) => setNewMedicine((prev) => ({ ...prev, genericName: value }))} />
                                <SelectField label="Category" value={newMedicine.category} onChange={(value) => setNewMedicine((prev) => ({ ...prev, category: value }))} options={["Analgesic", "Antibiotic", "Mouthwash", "Antiseptic", "Other"]} />
                                <Field label="Strength" value={newMedicine.strength} onChange={(value) => setNewMedicine((prev) => ({ ...prev, strength: value }))} placeholder="e.g. 500mg" />
                                <Field label="Dosage Form" value={newMedicine.dosageForm} onChange={(value) => setNewMedicine((prev) => ({ ...prev, dosageForm: value }))} placeholder="e.g. Tablet" />
                                <Field label="Default Instructions" value={newMedicine.instructions} onChange={(value) => setNewMedicine((prev) => ({ ...prev, instructions: value }))} />
                            </div>
                            <button type="button" onClick={() => void saveNewMedicine()} disabled={medicineSaving} className="mt-4 rounded-xl bg-teal px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50">
                                {medicineSaving ? "Saving..." : "Save Medicine"}
                            </button>
                        </div>
                    )}
                </div>

                <div className="mt-5 space-y-3">
                    {items.map((item, index) => (
                        <div key={index} className="rounded-xl border border-border-clinical p-4">
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <div className="min-w-0 flex-1">
                                    <Field label={`Medicine ${index + 1}`} value={item.medicineName} onChange={(value) => updateItem(index, "medicineName", value)} />
                                </div>
                                <button type="button" onClick={() => setItems((current) => current.filter((_, i) => i !== index))} className="mt-5 text-rose-600" aria-label="Remove medicine">
                                    <Trash2 className="size-4" />
                                </button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                <Field label="Strength" value={item.strength ?? ""} onChange={(value) => updateItem(index, "strength", value)} placeholder="e.g. 500mg" />
                                <Field label="Dosage *" value={item.dosage} onChange={(value) => updateItem(index, "dosage", value)} placeholder="e.g. 1 tablet" />
                                <Field label="Frequency *" value={item.frequency} onChange={(value) => updateItem(index, "frequency", value)} placeholder="e.g. 1+0+1" />
                                <Field label="Duration *" value={item.duration} onChange={(value) => updateItem(index, "duration", value)} placeholder="e.g. 5 days" />
                                <Field label="Quantity" value={item.quantity ?? ""} onChange={(value) => updateItem(index, "quantity", value)} />
                                <Field label="Instructions" value={item.instructions ?? ""} onChange={(value) => updateItem(index, "instructions", value)} placeholder="After meal..." />
                            </div>
                        </div>
                    ))}

                    {!items.length && (
                        <p className="rounded-xl bg-slate-50 p-5 text-center text-xs text-navy-muted">
                            Search or add a custom medicine to begin.
                        </p>
                    )}
                </div>

                <label className="mt-4 block text-xs font-medium text-navy-muted">
                    Additional Notes
                    <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="mt-1.5 w-full rounded-xl border border-border-clinical px-3 py-2.5 text-sm outline-none focus:border-teal" />
                </label>

                <button type="button" onClick={() => void save()} disabled={saving} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-xs font-bold text-white disabled:opacity-50">
                    <FilePlus2 className="size-4" />
                    {saving ? "Saving..." : editingId ? "Update Prescription Draft" : "Save Prescription Draft"}
                </button>
            </section>

            <section className="rounded-2xl border border-border-clinical bg-white p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-navy">Prescription History</h2>
                        <p className="mt-1 text-xs text-navy-muted">{patient.name}</p>
                    </div>
                    <button type="button" onClick={() => void loadHistory()} disabled={loading} className="rounded-lg border border-border-clinical p-2 text-navy-muted">
                        <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
                    </button>
                </div>

                <div className="space-y-3">
                    {records.map((record) => (
                        <article key={record.id} className="rounded-xl border border-border-clinical p-4">
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div>
                                    <p className="font-semibold text-navy">{record.title}</p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        {record.diagnosis || "No diagnosis"} · {record.status}
                                    </p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        {new Date(record.createdAt).toLocaleString()}
                                        {record.issuedAt ? ` · Issued ${new Date(record.issuedAt).toLocaleString()}` : ""}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <ActionButton onClick={() => view(record)} icon={<Eye className="size-3.5" />}>
                                        {viewingId === record.id ? "Hide" : "View"}
                                    </ActionButton>

                                    {record.status === "DRAFT" && (
                                        <>
                                            <ActionButton onClick={() => edit(record)} icon={<Pencil className="size-3.5" />}>Edit</ActionButton>
                                            <ActionButton danger disabled={actionId === record.id} onClick={() => void remove(record.id)} icon={<Trash2 className="size-3.5" />}>Delete</ActionButton>
                                            <ActionButton teal disabled={actionId === record.id} onClick={() => void issue(record.id)} icon={<Send className="size-3.5" />}>Issue</ActionButton>
                                        </>
                                    )}

                                    {record.status === "ISSUED" && (
                                        <ActionButton teal disabled={actionId === record.id} onClick={() => void downloadPdf(record.id)} icon={<Download className="size-3.5" />}>Download PDF</ActionButton>
                                    )}
                                </div>
                            </div>

                            {viewingId === record.id && (
                                <div className="mt-4 space-y-3 border-t border-border-clinical pt-4">
                                    <Detail label="Diagnosis" value={record.diagnosis || "Not provided"} />
                                    <Detail label="Additional Notes" value={record.notes || "No notes"} />
                                    <p className="text-xs font-bold text-navy">Prescribed Medicines</p>
                                    {(record.items ?? []).map((item, index) => (
                                        <div key={index} className="rounded-lg bg-slate-50 p-3">
                                            <p className="text-sm font-semibold text-navy">
                                                {index + 1}. {item.medicineName} {item.strength ? `(${item.strength})` : ""}
                                            </p>
                                            <p className="mt-1 text-xs text-navy-muted">
                                                Dosage: {item.dosage} · Frequency: {item.frequency} · Duration: {item.duration}
                                            </p>
                                            {item.quantity && <p className="mt-1 text-xs text-navy-muted">Quantity: {item.quantity}</p>}
                                            {item.instructions && <p className="mt-1 whitespace-pre-wrap text-xs text-navy-muted">Instructions: {item.instructions}</p>}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </article>
                    ))}

                    {!records.length && !loading && (
                        <p className="py-5 text-center text-xs text-navy-muted">No prescriptions found for this patient.</p>
                    )}
                </div>
            </section>
        </div>
    );
}

function Field({
    label, value, onChange, placeholder,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="mt-1.5 w-full rounded-lg border border-border-clinical px-3 py-2.5 text-sm text-navy outline-none focus:border-teal" />
        </label>
    );
}

function SelectField({
    label, value, onChange, options,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: string[];
}) {
    return (
        <label className="block text-xs font-medium text-navy-muted">
            {label}
            <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1.5 w-full rounded-lg border border-border-clinical bg-white px-3 py-2.5 text-sm">
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
        </label>
    );
}

function ActionButton({
    children, onClick, icon, danger, teal, disabled,
}: {
    children: React.ReactNode;
    onClick: () => void;
    icon: React.ReactNode;
    danger?: boolean;
    teal?: boolean;
    disabled?: boolean;
}) {
    return (
        <button type="button" onClick={onClick} disabled={disabled} className={`flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${danger ? "border border-rose-200 text-rose-600" : teal ? "bg-teal/10 text-teal" : "border border-border-clinical text-navy"}`}>
            {icon}{children}
        </button>
    );
}

function Detail({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-muted">{label}</p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-navy">{value}</p>
        </div>
    );
}
