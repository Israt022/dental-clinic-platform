import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type ToothConditionStatus =
    | "Healthy"
    | "Caries"
    | "Filling"
    | "Crown"
    | "RootCanal"
    | "Missing"
    | "Implant"
    | "AttentionNeeded";

export type ToothSurface =
    | "Mesial"
    | "Distal"
    | "Occlusal"
    | "Buccal"
    | "Lingual";

export interface ClinicalPatientProfile {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    dateOfBirth: string | null;
    gender: string | null;
    bloodGroup: string | null;
    medicalIntake: {
        drugAllergies: string | null;
        hasBloodPressure: boolean;
        hasDiabetes: boolean;
        isPregnant: boolean | null;
        bloodThinners: boolean;
        chronicConditions: string | null;
        currentMedications: string | null;
        dentalAnxietyLevel: string | null;
    } | null;
}

export interface OdontogramTooth {
    toothNumber: number;
    condition: ToothConditionStatus;
    surface: ToothSurface | null;
    notes: string | null;
    materialUsed: string | null;
    treatmentDate: string | null;
    updatedBy: string | null;
}

export interface ToothHistoryEntry {
    id: string;
    toothNumber: number;
    previousCondition: ToothConditionStatus | null;
    condition: ToothConditionStatus;
    surface: ToothSurface | null;
    notes: string | null;
    materialUsed: string | null;
    recordedAt: string;
    dentistName: string;
}

export interface ClinicalSoapNote {
    id: string;
    patientId: string;
    dentistId: string;
    appointmentId: string | null;
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
    createdAt: string;
    updatedAt: string;
    dentist: { id: string; name: string };
    appointment: { id: string; appointmentDate: string } | null;
}

export interface DiagnosticFileRecord {
    id: string;
    recordType: "XRay" | "CBCT" | "ClinicalReport";
    title: string;
    notes: string | null;
    fileName: string;
    mimeType: string;
    fileSize: number;
    createdAt: string;
    uploadedBy: { id: string; name: string } | null;
}

export interface ClinicalAppointmentEntry {
    id: string;
    appointmentDate: string;
    status: string;
    reason: string | null;
    dentist: { id: string; name: string };
    branch: { id: string; name: string } | null;
    appointmentServices: { serviceName: string }[];
}

export interface DoctorClinicalChartData {
    patient: ClinicalPatientProfile;
    teeth: OdontogramTooth[];
    toothHistory: ToothHistoryEntry[];
    clinicalNotes: ClinicalSoapNote[];
    diagnosticFiles: DiagnosticFileRecord[];
    appointments: ClinicalAppointmentEntry[];
}

async function getDentistToken(): Promise<string> {
    if (!API_URL) throw new Error("API URL is not configured.");
    const {
        data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }
    return session.access_token;
}

export async function getDoctorPatientClinicalChart(
    patientId: string,
): Promise<DoctorClinicalChartData> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/patients/${encodeURIComponent(patientId)}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(
            result.message || "Failed to load patient clinical chart.",
        );
    }
    return result.data as DoctorClinicalChartData;
}

export async function saveOdontogramTooth(
    patientId: string,
    payload: {
        toothNumber: number;
        condition: ToothConditionStatus;
        surface: ToothSurface | null;
        notes?: string;
        materialUsed?: string;
    },
): Promise<{ message: string }> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/patients/${encodeURIComponent(patientId)}/odontogram`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to save tooth condition.");
    }
    return result;
}

export async function createSoapNote(
    patientId: string,
    payload: {
        appointmentId?: string;
        subjective: string;
        objective: string;
        assessment: string;
        plan: string;
    },
): Promise<{ message: string; data: ClinicalSoapNote }> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/patients/${encodeURIComponent(patientId)}/notes`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to save SOAP note.");
    }
    return result;
}

export async function updateSoapNote(
    noteId: string,
    payload: {
        subjective: string;
        objective: string;
        assessment: string;
        plan: string;
    },
): Promise<{ message: string; data: ClinicalSoapNote }> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/notes/${encodeURIComponent(noteId)}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to update SOAP note.");
    }
    return result;
}

export async function uploadDiagnosticFile(
    patientId: string,
    formData: FormData,
): Promise<{ message: string; data: DiagnosticFileRecord }> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/patients/${encodeURIComponent(patientId)}/files`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to upload diagnostic file.");
    }
    return result;
}

export async function getDiagnosticSignedUrl(
    recordId: string,
): Promise<string> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/files/${encodeURIComponent(recordId)}/signed-url`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load secure file URL.");
    }
    return result.data.signedUrl as string;
}

export async function deleteDiagnosticFile(recordId: string): Promise<void> {
    const token = await getDentistToken();
    const res = await fetch(
        `${API_URL}/doctor/clinical/files/${encodeURIComponent(recordId)}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );
    const result = await res.json();
    if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to delete file.");
    }
}
