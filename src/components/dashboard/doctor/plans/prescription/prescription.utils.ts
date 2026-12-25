import type {
    Medicine,
    PrescriptionItemInput,
    PrescriptionRecord,
} from "@/types/doctorPlans";

export const emptyMedicine = (): PrescriptionItemInput => ({
    medicineName: "",
    strength: "",
    dosage: "",
    frequency: "",
    duration: "",
    quantity: "",
    instructions: "",
});

export const isDraftPrescription = (record: PrescriptionRecord) =>
    String(record.status).toUpperCase() === "DRAFT";

export const getPrescriptionItems = (
    record: PrescriptionRecord,
): PrescriptionItemInput[] =>
    Array.isArray(record.items)
        ? record.items.map((item) => ({ ...item }))
        : [];

export const medicineToPrescriptionItem = (
    medicine: Medicine,
): PrescriptionItemInput => ({
    ...emptyMedicine(),
    medicineId: medicine.id,
    medicineName: medicine.name,
    strength: medicine.strength ?? "",
});