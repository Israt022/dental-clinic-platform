import { supabase } from "@/lib/supabase";

import type {
    AvailabilityMutationResponse,
    DoctorAvailabilityResponse,
    LeavePayload,
    ReceptionAlertsResponse,
    WeeklyAvailabilityPayload,
} from "@/types/doctorAvailability";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getAuthHeaders(): Promise<HeadersInit> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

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

async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            ...headers,
            ...options.headers,
        },
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Something went wrong. Please try again.",
        );
    }

    return result as T;
}

export async function getDoctorAvailability(): Promise<DoctorAvailabilityResponse> {
    return apiRequest<DoctorAvailabilityResponse>(
        "/doctor/availability",
        { method: "GET" },
    );
}

export async function updateWeeklyAvailability(
    branchId: string,
    payload: WeeklyAvailabilityPayload,
): Promise<AvailabilityMutationResponse> {
    return apiRequest<AvailabilityMutationResponse>(
        `/doctor/availability/weekly/${encodeURIComponent(branchId)}`,
        {
            method: "PUT",
            body: JSON.stringify(payload),
        },
    );
}

export async function createDoctorLeave(
    payload: LeavePayload,
): Promise<AvailabilityMutationResponse> {
    return apiRequest<AvailabilityMutationResponse>(
        "/doctor/availability/leaves",
        {
            method: "POST",
            body: JSON.stringify(payload),
        },
    );
}

export async function updateDoctorLeave(
    leaveId: string,
    payload: LeavePayload,
): Promise<AvailabilityMutationResponse> {
    return apiRequest<AvailabilityMutationResponse>(
        `/doctor/availability/leaves/${encodeURIComponent(leaveId)}`,
        {
            method: "PATCH",
            body: JSON.stringify(payload),
        },
    );
}

export async function deleteDoctorLeave(
    leaveId: string,
): Promise<AvailabilityMutationResponse> {
    return apiRequest<AvailabilityMutationResponse>(
        `/doctor/availability/leaves/${encodeURIComponent(leaveId)}`,
        { method: "DELETE" },
    );
}

export async function getAvailabilityAlerts(): Promise<ReceptionAlertsResponse> {
    return apiRequest<ReceptionAlertsResponse>(
        "/doctor/availability/alerts",
        { method: "GET" },
    );
}

export async function markAvailabilityAlertRead(
    alertId: string,
): Promise<AvailabilityMutationResponse> {
    return apiRequest<AvailabilityMutationResponse>(
        `/doctor/availability/alerts/${encodeURIComponent(alertId)}/read`,
        { method: "PATCH" },
    );
}