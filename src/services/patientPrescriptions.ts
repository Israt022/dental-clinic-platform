import { getBookingAccessToken } from "@/services/appointments";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface PatientPrescriptionItem {
    id: string;
    medicineName: string;
    strength: string | null;
    dosage: string;
    frequency: string;
    duration: string;
    quantity: string | null;
    instructions: string | null;
}

export interface PatientPrescription {
    id: string;
    patientId: string;
    dentistId: string;
    appointmentId: string | null;
    title: string | null;
    diagnosis: string | null;
    notes: string | null;
    status: string;
    dentistName: string;
    dentistLicenseNo: string | null;
    signatureUrl: string | null;
    issuedAt: string | null;
    createdAt: string;
    items: PatientPrescriptionItem[];
    appointment: {
        id: string;
        appointmentDate: string;
        branch: { name: string } | null;
    } | null;
    dentist: { id: string; name: string };
}

export interface PostOpChecklistTask {
    index: number;
    label: string;
    completed: boolean;
}

export interface PatientPostOpInstruction {
    id: string;
    title: string;
    procedure: string;
    content: string;
    publishedAt: string | null;
    dentist: { id: string; name: string };
    treatmentPlanItem: {
        id: string;
        procedureName: string;
        status: string;
        updatedAt: string;
    } | null;
    tasks: PostOpChecklistTask[];
    completedSteps: number[];
    completedCount: number;
    totalTasks: number;
    progressPercent: number;
}

async function getPatientToken(): Promise<string> {
    const token = await getBookingAccessToken();
    if (!token) {
        throw new Error("Authentication required. Please login again.");
    }
    return token;
}

export async function getPatientPrescriptions(): Promise<PatientPrescription[]> {
    const token = await getPatientToken();
    const res = await fetch(`${API_URL}/patient/prescriptions`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load prescriptions.");
    }
    return json.data;
}

export async function downloadPatientPrescriptionPdf(id: string): Promise<void> {
    const token = await getPatientToken();
    const res = await fetch(
        `${API_URL}/patient/prescriptions/${encodeURIComponent(id)}/pdf`,
        {
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        throw new Error(errJson?.message || "Failed to download prescription PDF.");
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prescription-${id.slice(0, 8)}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

export async function getPatientPostOpCare(): Promise<PatientPostOpInstruction[]> {
    const token = await getPatientToken();
    const res = await fetch(`${API_URL}/patient/post-op-care`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load post-op care instructions.");
    }
    return json.data;
}

export async function togglePatientPostOpChecklistItem(
    instructionId: string,
    stepIndex: number,
    completed: boolean,
): Promise<{
    instructionId: string;
    completedSteps: number[];
    completedCount: number;
    totalTasks: number;
    progressPercent: number;
}> {
    const token = await getPatientToken();
    const res = await fetch(
        `${API_URL}/patient/post-op-care/${encodeURIComponent(instructionId)}/checklist/${stepIndex}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ completed }),
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update checklist.");
    }
    return json.data;
}
