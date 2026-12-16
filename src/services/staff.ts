
import { supabase } from "@/lib/supabase";

export type StaffRole = "Dentist" | "Receptionist" | "ClinicAdmin";

export interface StaffMember {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    role: StaffRole;
    isActive: boolean;
    createdAt: string;
}

interface StaffApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function staffRequest<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<StaffApiResponse<T>> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const {
        data: { session },
        error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.access_token) {
        throw new Error("Your session has expired. Please sign in again.");
    }

    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/staff${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
                ...options.headers,
            },
            cache: "no-store",
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong.");
    }

    return result as StaffApiResponse<T>;
}

export async function getStaffMembers(): Promise<StaffMember[]> {
    const result = await staffRequest<StaffMember[]>("/management");
    return result.data;
}
export async function createStaff(payload: {
    name: string;
    email: string;
    password: string;
    role: "Dentist" | "Receptionist";
}) {
    return staffRequest<StaffMember>("/management", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}
export async function updateStaffStatus(
    id: string,
    isActive: boolean,
) {
    return staffRequest<StaffMember>(
        `/management/${encodeURIComponent(id)}/status`,
        {
            method: "PATCH",
            body: JSON.stringify({ isActive }),
        },
    );
}
