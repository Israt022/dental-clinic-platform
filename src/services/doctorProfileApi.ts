
import { supabase } from "@/lib/supabase";

export interface DoctorProfile {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    avatar: string | null;
    dateOfBirth: string | null;
    gender: "Male" | "Female" | "Other" | "PreferNotToSay" | null;
    address: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface DoctorProfileResponse {
    success: boolean;
    message?: string;
    data: DoctorProfile;
}

export interface UpdateDoctorProfilePayload {
    name?: string;
    phone?: string | null;
    dateOfBirth?: string | null;
    gender?: DoctorProfile["gender"];
    address?: string | null;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getAuthToken() {
    const {
        data: { session },
        error,
    } = await supabase.auth.getSession();

    if (error || !session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    return session.access_token;
}

export async function getDoctorProfile(): Promise<DoctorProfileResponse> {
    const token = await getAuthToken();

    const response = await fetch(`${API_URL}/doctor/profile`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch doctor profile.");
    }

    return result;
}

export async function updateDoctorProfile(
    payload: UpdateDoctorProfilePayload
): Promise<DoctorProfileResponse> {
    const token = await getAuthToken();

    const response = await fetch(`${API_URL}/doctor/profile`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update doctor profile.");
    }

    return result;
}

export async function uploadDoctorAvatar(
    file: File
): Promise<DoctorProfileResponse> {
    const token = await getAuthToken();

    const formData = new FormData();
    formData.append("avatar", file);

    const response = await fetch(`${API_URL}/doctor/profile/avatar`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
        },
        body: formData,
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to upload profile photo.");
    }

    return result;
}
