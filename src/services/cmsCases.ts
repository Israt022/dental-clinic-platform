import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type ModerationStatus = "Pending" | "Approved" | "Rejected";

export interface AdminCmsCaseRecord {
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
    status: ModerationStatus;
    moderationFeedback: string | null;
    reviewedAt: string | null;
    createdAt: string;
    updatedAt: string;
    dentist: { id: string; name: string; email: string | null };
    service: { id: string; name: string; category: string } | null;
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

export async function getAdminCmsCases(
    status?: string,
): Promise<AdminCmsCaseRecord[]> {
    const token = await getAdminToken();
    const qs =
        status && ["Pending", "Approved", "Rejected"].includes(status)
            ? `?status=${encodeURIComponent(status)}`
            : "";
    const res = await fetch(`${API_URL}/cms/clinic/cases${qs}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load submitted cases.");
    }
    return json.data;
}

export async function moderateAdminCmsCase(
    id: string,
    payload: {
        status: "Approved" | "Rejected";
        moderationFeedback?: string;
    },
): Promise<AdminCmsCaseRecord> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/cases/${encodeURIComponent(id)}/moderate`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to moderate case.");
    }
    return json.data;
}
