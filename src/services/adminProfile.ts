
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AdminProfile {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    avatar: string | null;
    role: "ClinicAdmin";
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AdminProfileActivity {
    id: string;
    action: string;
    ipAddress: string | null;
    device: string | null;
    createdAt: string;
}

export interface AdminProfileResponse {
    profile: AdminProfile;
    security: {
        mfaVerified: boolean;
        sessionAssurance: string;
    };
    activity: AdminProfileActivity[];
}

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

const getAccessToken = async () => {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    const token = data.session?.access_token;

    if (!token) {
        throw new Error("Your session has expired. Please log in again.");
    }

    return token;
};

const request = async <T>(
    path: string,
    options: RequestInit = {},
): Promise<ApiResponse<T>> => {
    if (!API_URL) {
        throw new Error("NEXT_PUBLIC_API_URL is not configured.");
    }

    const token = await getAccessToken();

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            Authorization: `Bearer ${token}`,
            ...(options.body instanceof FormData
                ? {}
                : { "Content-Type": "application/json" }),
            ...options.headers,
        },
        cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.success) {
        throw new Error(
            result?.message || "Something went wrong. Please try again.",
        );
    }

    return result as ApiResponse<T>;
};

export const getAdminProfile = async () => {
    const response = await request<AdminProfileResponse>(
        "/admin/profile/profile",
    );

    return response.data;
};

export const updateAdminProfile = async (payload: {
    name: string;
    phone: string | null;
}) => {
    const response = await request<AdminProfile>(
        "/admin/profile/profile",
        {
            method: "PATCH",
            body: JSON.stringify(payload),
        },
    );

    return response.data;
};

export const uploadAdminAvatar = async (file: File) => {
    const formData = new FormData();
    formData.append("avatar", file);

    const response = await request<{
        id: string;
        name: string;
        email: string;
        phone: string | null;
        avatar: string | null;
    }>("/patient/profile/avatar", {
        method: "POST",
        body: formData,
    });

    return response.data;
};

export const requestAdminPasswordReset = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
        throw new Error(error.message);
    }
};

export const logoutAdminSession = async () => {
    const { data } = await supabase.auth.getSession();
    const token =
        typeof window !== "undefined"
            ? localStorage.getItem("phoneOtpAccessToken") ||
            data.session?.access_token
            : data.session?.access_token;

    if (API_URL && token) {
        await fetch(`${API_URL}/auth/logout`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        }).catch(() => undefined);
    }

    await supabase.auth.signOut({ scope: "local" });

    if (typeof window !== "undefined") {
        localStorage.removeItem("phoneOtpAccessToken");
        localStorage.removeItem("phoneOtpUser");
        localStorage.removeItem("staffRole");
        window.dispatchEvent(new Event("patient-auth-changed"));
        window.location.assign("/");
    }
};
