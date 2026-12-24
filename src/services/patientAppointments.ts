import { getBookingAccessToken } from "@/services/appointments";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface PatientAppointmentService {
    id: string;
    serviceId: string;
    serviceName: string;
    durationMins: number;
    bufferMins: number;
    unitPrice: number | string;
}

export interface PatientClinicalRecordSummary {
    id: string;
    recordType: string;
    title: string;
    createdAt: string;
}

export interface PatientAppointment {
    id: string;
    appointmentDate: string;
    appointmentEnd?: string | null;
    reason: string | null;
    painScale?: number | null;
    hasMedicalAlert?: boolean;
    paymentOption?: "Deposit" | "PayAtClinic";
    paymentStatus?: string;
    totalAmount?: number | string;
    status:
        | "Pending"
        | "PendingLock"
        | "Confirmed"
        | "CheckedIn"
        | "InProgress"
        | "Completed"
        | "Cancelled";
    dentist: {
        id: string;
        name: string;
        avatar: string | null;
        specialty?: string | null;
    };
    branch?: {
        id: string;
        name: string;
        address: string | null;
    } | null;
    chair?: {
        id: string;
        name: string;
        code: string;
    } | null;
    appointmentServices?: PatientAppointmentService[];
    clinicalRecords?: PatientClinicalRecordSummary[];
}

export interface PatientAppointmentsResponse {
    success: boolean;
    message: string;
    data: {
        stats: {
            total: number;
            upcoming: number;
            completed: number;
            canceled: number;
        };
        upcomingAppointments: PatientAppointment[];
        pastAppointments: PatientAppointment[];
        canceledAppointments: PatientAppointment[];
    };
}

async function authHeaders() {
    const token = await getBookingAccessToken();
    if (!token) {
        throw new Error("Authentication required. Please login again.");
    }
    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };
}

export async function getPatientAppointments(): Promise<PatientAppointmentsResponse> {
    const headers = await authHeaders();

    const response = await fetch(`${API_URL}/appointments/mine`, {
        method: "GET",
        headers,
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to fetch patient appointments."
        );
    }

    return result;
}

export async function reschedulePatientAppointment(
    id: string,
    appointmentDate: string
): Promise<{ success: boolean; message: string; data: PatientAppointment }> {
    const headers = await authHeaders();

    const response = await fetch(
        `${API_URL}/appointments/${encodeURIComponent(id)}/reschedule`,
        {
            method: "POST",
            headers,
            body: JSON.stringify({ appointmentDate }),
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to reschedule appointment."
        );
    }

    return result;
}

export async function cancelPatientAppointment(
    id: string,
    reason?: string
): Promise<{ success: boolean; message: string; data: PatientAppointment }> {
    const headers = await authHeaders();

    const response = await fetch(
        `${API_URL}/appointments/${encodeURIComponent(id)}/cancel`,
        {
            method: "POST",
            headers,
            body: JSON.stringify({ reason }),
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to cancel appointment.");
    }

    return result;
}
