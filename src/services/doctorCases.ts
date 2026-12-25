import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type CaseModerationStatus = "Pending" | "Approved" | "Rejected";

export interface DoctorPerformanceStats {
    completedProcedures: number;
    completedAppointments: number;
    totalDistinctPatients: number;
    returningPatients: number;
    returnVisitRate: number;
    satisfactionScore: number | null;
}

export interface DoctorCaseServiceOption {
    id: string;
    name: string;
    category: string;
}

export interface DoctorBeforeAfterCase {
    id: string;
    dentistId: string;
    serviceId: string | null;
    title: string;
    diagnosis: string | null;
    treatmentDuration: string | null;
    beforeImageUrl: string;
    afterImageUrl: string;
    consentRefId: string;
    consentVerified: boolean;
    procedureTags: string[];
    status: CaseModerationStatus;
    moderationFeedback: string | null;
    reviewedAt: string | null;
    createdAt: string;
    updatedAt: string;
    service: { id: string; name: string; category: string } | null;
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

export async function getDoctorCaseStats(): Promise<DoctorPerformanceStats> {
    const token = await getDentistToken();
    const res = await fetch(`${API_URL}/doctor/cases/stats`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load performance KPIs.");
    }
    return json.data;
}

export async function getDoctorCaseServices(): Promise<DoctorCaseServiceOption[]> {
    const token = await getDentistToken();
    const res = await fetch(`${API_URL}/doctor/cases/services`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load dental services.");
    }
    return json.data;
}

export async function getDoctorCases(): Promise<DoctorBeforeAfterCase[]> {
    const token = await getDentistToken();
    const res = await fetch(`${API_URL}/doctor/cases`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load submitted cases.");
    }
    return json.data;
}

export async function submitDoctorCase(
    formData: FormData,
): Promise<DoctorBeforeAfterCase> {
    const token = await getDentistToken();
    const res = await fetch(`${API_URL}/doctor/cases`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to submit clinical case.");
    }
    return json.data;
}

export async function updateDoctorCase(
    id: string,
    formData: FormData,
): Promise<DoctorBeforeAfterCase> {
    const token = await getDentistToken();
    const res = await fetch(`${API_URL}/doctor/cases/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update clinical case.");
    }
    return json.data;
}

export async function deleteDoctorCase(id: string): Promise<void> {
    const token = await getDentistToken();
    const res = await fetch(`${API_URL}/doctor/cases/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete clinical case.");
    }
}
