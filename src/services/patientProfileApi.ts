import { supabase } from "@/lib/supabase";
import type {
    PatientProfileResponse,
    UpdatePatientProfilePayload,
} from "@/types/patientProfile";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getAuthHeaders() {
    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
    };
}

export async function getPatientProfile(): Promise<PatientProfileResponse> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${API_URL}/patient/profile`, {
        method: "GET",
        headers,
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch patient profile");
    }

    return result;
}

export async function updatePatientProfile(
    payload: UpdatePatientProfilePayload
): Promise<PatientProfileResponse> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${API_URL}/patient/profile`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update patient profile");
    }

    return result;
}
export async function uploadPatientAvatar(
    file: File
): Promise<PatientProfileResponse> {
    const {
        data: { session },
        error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const formData = new FormData();
    formData.append("avatar", file);

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/patient/profile/avatar`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${session.access_token}`,
            },
            body: formData,
            cache: "no-store",
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to upload profile photo.");
    }

    return result;
}
