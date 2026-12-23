import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface BookingDoctor {
    id: string;
    name: string;
    avatar: string | null;
    email: string | null;
    phone: string | null;
}

export interface BookingBranch {
    id: string;
    name: string;
    slug: string;
    address: string | null;
    phone: string | null;
    timezone: string;
}

export interface BookingService {
    id: string;
    name: string;
    slug: string;
    category: string;
    shortDescription: string;
    durationMins: number;
    bufferMins: number;
    basePrice: number | string;
    depositAmount: number | string;
    iconName: string | null;
    isCalculatorEnabled: boolean;
}

export interface AvailabilitySlot {
    startTime: string;
    endTime: string;
    availableChairs: {
        id: string;
        name: string;
    }[];
}

export interface BookingAvailability {
    date: string;
    branch: {
        id: string;
        name: string;
        timezone: string;
    };
    dentistId: string;
    services: {
        id: string;
        name: string;
        durationMins: number;
        bufferMins: number;
        basePrice: number | string;
    }[];
    durationMins: number;
    slots: AvailabilitySlot[];
    groupedSlots: {
        morning: AvailabilitySlot[];
        afternoon: AvailabilitySlot[];
        evening: AvailabilitySlot[];
    };
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface GuestAppointmentPayload {
    name: string;
    email: string;
    phone: string;
    dentistId: string;
    appointmentDate: string;
    reason: string;
}

export interface PatientAppointmentPayload {
    dentistId: string;
    appointmentDate: string;
    reason: string;
}

async function getAccessToken() {
    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    return session.access_token;
}

async function parseResponse<T>(
    response: Response
): Promise<ApiResponse<T>> {
    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong.");
    }

    return result;
}

// Fetch active branches
export async function getBookingBranches(): Promise<BookingBranch[]> {
    const response = await fetch(`${API_URL}/appointments/branches`, {
        method: "GET",
        cache: "no-store",
    });

    const result = await parseResponse<BookingBranch[]>(response);
    return result.data;
}

// Fetch active dentists, optionally filtered by branch
export async function getBookingDoctors(
    branchId?: string
): Promise<BookingDoctor[]> {
    const query = branchId
        ? `?branchId=${encodeURIComponent(branchId)}`
        : "";

    const response = await fetch(
        `${API_URL}/appointments/doctors${query}`,
        {
            method: "GET",
            cache: "no-store",
        }
    );

    const result = await parseResponse<BookingDoctor[]>(response);
    return result.data;
}

// Fetch active dental services
export async function getBookingServices(): Promise<BookingService[]> {
    const response = await fetch(`${API_URL}/appointments/services`, {
        method: "GET",
        cache: "no-store",
    });

    const result = await parseResponse<BookingService[]>(response);
    return result.data;
}

// Fetch live available slots
export async function getBookingAvailability(params: {
    branchId: string;
    dentistId: string;
    date: string;
    serviceIds: string[];
}): Promise<BookingAvailability> {
    const query = new URLSearchParams({
        branchId: params.branchId,
        dentistId: params.dentistId,
        date: params.date,
        serviceIds: params.serviceIds.join(","),
    });

    const response = await fetch(
        `${API_URL}/appointments/availability?${query.toString()}`,
        {
            method: "GET",
            cache: "no-store",
        }
    );

    const result = await parseResponse<BookingAvailability>(response);
    return result.data;
}

// Create guest appointment
export async function createGuestAppointment(
    payload: GuestAppointmentPayload
) {
    const response = await fetch(`${API_URL}/appointments/guest`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    return parseResponse(response);
}

// Create logged-in patient appointment
export async function createPatientAppointment(
    payload: PatientAppointmentPayload
) {
    const accessToken = await getAccessToken();

    const response = await fetch(`${API_URL}/appointments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(payload),
    });

    return parseResponse(response);
}
