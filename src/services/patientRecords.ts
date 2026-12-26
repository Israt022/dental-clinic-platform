import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface PatientTooth {
    toothNumber: number;
    condition: string;
    treatmentDate: string | null;
    notes: string | null;
    materialUsed: string | null;
}

export interface ToothDetails extends PatientTooth {
    dentist: {
        id: string;
        name: string;
    } | null;
    history: {
        id: string;
        condition: string;
        previousCondition: string | null;
        surface: string | null;
        notes: string | null;
        materialUsed: string | null;
        treatmentDate: string;
        recordedAt: string;
        dentist: {
            id: string;
            name: string;
        } | null;
    }[];
}

export interface DiagnosticRecord {
    id: string;
    title: string;
    description: string | null;
    recordType: string;
    originalFileName: string;
    mimeType: string;
    fileSizeBytes: number;
    signedUrl?: string | null;
    recordedAt: string;
    uploadedBy: {
        id: string;
        name: string;
    };
    appointment: {
        id: string;
        appointmentDate: string;
    } | null;
}

export interface PatientTreatmentPlan {
    id: string;
    title: string;
    diagnosis: string | null;
    notes: string | null;
    status: string;
    consentStatus: string;
    totalCost: number;
    depositAmount: number;
    dentist: {
        id: string;
        name: string;
    };
    items: {
        id: string;
        procedureName: string;
        toothNumber: number | null;
        visitNumber: number;
        price: number;
        status: string;
        notes: string | null;
    }[];
    progress: {
        totalVisits: number;
        completedVisits: number;
        totalItems: number;
        completedItems: number;
    };
}

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

async function patientRecordsFetch<T>(
    endpoint: string
): Promise<ApiResponse<T>> {
    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(`${API_URL}/patient-records${endpoint}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
        },
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch patient records.");
    }

    return result;
}

export async function getPatientRecordsSummary() {
    return patientRecordsFetch<{
        stats: {
            totalRecords: number;
            diagnosticImages: number;
            treatmentPlans: number;
        };
        teeth: PatientTooth[];
    }>("/summary");
}

export async function getPatientToothDetails(toothNumber: number) {
    return patientRecordsFetch<ToothDetails>(`/teeth/${toothNumber}`);
}

export async function getPatientDiagnostics() {
    return patientRecordsFetch<DiagnosticRecord[]>("/diagnostics");
}

export async function getPatientTreatmentPlans() {
    return patientRecordsFetch<PatientTreatmentPlan[]>("/treatment-plans");
}