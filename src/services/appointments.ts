
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface BookingDoctor {
    id: string;
    name: string;
    avatar: string | null;
    email: string | null;
    phone: string | null;
    specialty: string | null;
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

export type BookingPaymentOption = "Deposit" | "PayAtClinic";

export interface BookingPayload {
    branchId: string;
    dentistId: string;
    serviceIds: string[];
    appointmentDate: string;
    reason: string;
    painScale: number;
    hasMedicalAlert: boolean;
    medicalAlertDetails?: string;
    paymentOption: BookingPaymentOption;
}

export interface GuestBookingPayload extends BookingPayload {
    guestName: string;
    guestPhone: string;
    guestEmail?: string;
}

export interface PatientBookingResult {
    appointment: {
        id: string;
        appointmentDate: string;
        status: string;
        branch: {
            id: string;
            name: string;
        };
        dentist: {
            id: string;
            name: string;
        };
        chair: {
            id: string;
            name: string;
            code: string;
        } | null;
        appointmentServices: unknown[];
    };
    payment: {
        required: boolean;
        status: string;
        lockExpiresAt: string | null;
        message: string;
    };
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

export async function getBookingAccessToken(): Promise<string | null> {
    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (session?.access_token) {
        return session.access_token;
    }

    if (typeof window !== "undefined") {
        return localStorage.getItem("phoneOtpAccessToken");
    }

    return null;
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

// Fetch active dentists
export async function getBookingDoctors(
    branchId?: string,
    serviceIds: string[] = []
): Promise<BookingDoctor[]> {
    const params = new URLSearchParams();

    if (branchId) {
        params.set("branchId", branchId);
    }

    if (serviceIds.length) {
        params.set("serviceIds", serviceIds.join(","));
    }

    const query = params.toString();

    const response = await fetch(
        `${API_URL}/appointments/doctors${query ? `?${query}` : ""}`
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load dentists.");
    }

    return result.data;
}
// Fetch active services
export async function getBookingServices(): Promise<BookingService[]> {
    const response = await fetch(`${API_URL}/appointments/services`, {
        method: "GET",
        cache: "no-store",
    });

    const result = await parseResponse<BookingService[]>(response);
    return result.data;
}

// Fetch available slots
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

// Authenticated patient booking
export async function createPatientBooking(
    payload: BookingPayload
): Promise<PatientBookingResult> {
    const accessToken = await getBookingAccessToken();

    if (!accessToken) {
        throw new Error("Please login to continue.");
    }

    const response = await fetch(`${API_URL}/appointments/booking`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(payload),
    });

    const result = await parseResponse<PatientBookingResult>(response);
    return result.data;
}

// Guest booking (no OTP)
export async function createGuestBooking(
    payload: GuestBookingPayload
): Promise<PatientBookingResult> {
    const response = await fetch(
        `${API_URL}/appointments/booking/guest`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    const result = await parseResponse<PatientBookingResult>(response);
    return result.data;
}

export interface SslCommerzInitResult {
    gatewayPageUrl: string;
    tranId: string;
    amount: number;
    currency: string;
}

export async function initSslCommerzPayment(
    appointmentId: string
): Promise<SslCommerzInitResult> {
    const response = await fetch(`${API_URL}/payments/sslcommerz/init`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ appointmentId }),
    });

    const result = await parseResponse<SslCommerzInitResult>(response);
    return result.data;
}

export async function getSslCommerzPaymentStatus(
    appointmentId: string,
    tranId: string
): Promise<PatientBookingResult> {
    const query = new URLSearchParams({ tranId });
    const response = await fetch(
        `${API_URL}/payments/sslcommerz/status/${encodeURIComponent(appointmentId)}?${query.toString()}`,
        {
            method: "GET",
            cache: "no-store",
        }
    );

    const result = await parseResponse<PatientBookingResult>(response);
    return result.data;
}
