import { getBookingAccessToken } from "@/services/appointments";
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type ReviewModerationStatus = "Pending" | "Approved" | "Rejected";

export interface PatientReviewRecord {
    id: string;
    patientId: string | null;
    appointmentId: string | null;
    serviceId: string | null;
    dentistId: string | null;
    patientName: string;
    serviceTag: string | null;
    rating: number;
    comment: string;
    status: ReviewModerationStatus;
    isApproved: boolean;
    createdAt: string;
    updatedAt: string;
}

async function getAdminToken(): Promise<string> {
    if (!API_URL) throw new Error("API URL is not configured.");
    const {
        data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }
    return session.access_token;
}

export async function getMyPatientReviews(): Promise<PatientReviewRecord[]> {
    const token = await getBookingAccessToken();
    if (!token) throw new Error("Authentication required.");
    const res = await fetch(`${API_URL}/patient/reviews`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load your reviews.");
    }
    return json.data;
}

export async function submitPatientReview(payload: {
    appointmentId: string;
    rating: number;
    comment: string;
}): Promise<PatientReviewRecord> {
    const token = await getBookingAccessToken();
    if (!token) throw new Error("Authentication required.");
    const res = await fetch(`${API_URL}/patient/reviews`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to submit review.");
    }
    return json.data;
}

export async function getAdminReviews(
    status?: string,
): Promise<PatientReviewRecord[]> {
    const token = await getAdminToken();
    const qs =
        status && ["Pending", "Approved", "Rejected"].includes(status)
            ? `?status=${encodeURIComponent(status)}`
            : "";
    const res = await fetch(`${API_URL}/cms/clinic/reviews${qs}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load reviews.");
    }
    return json.data;
}

export async function moderateAdminReview(
    id: string,
    status: "Approved" | "Rejected",
): Promise<PatientReviewRecord> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/reviews/${encodeURIComponent(id)}/moderate`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status }),
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to moderate review.");
    }
    return json.data;
}

export async function deleteAdminReview(id: string): Promise<void> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/reviews/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete review.");
    }
}
