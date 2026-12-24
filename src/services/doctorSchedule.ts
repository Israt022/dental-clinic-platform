
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type AppointmentStatus =
    | "Pending"
    | "Confirmed"
    | "CheckedIn"
    | "InProgress"
    | "Completed"
    | "Cancelled";

export interface DoctorSchedulePatient {
    id: string | null;
    name: string | null;
    email: string | null;
    phone: string | null;
    avatar: string | null;
    dateOfBirth: string | null;
    bloodGroup: string | null;
    isGuest: boolean;
}

export interface DoctorScheduleService {
    id: string;
    name: string;
    category: string;
    durationMins: number;
}

export interface DoctorScheduleAppointment {
    id: string;
    appointmentDate: string;
    status: AppointmentStatus;
    reason: string | null;
    patient: DoctorSchedulePatient;
    service: DoctorScheduleService | null;
    procedure: string;
}

export interface DoctorScheduleResponse {
    success: boolean;
    message: string;
    data: {
        date: string;
        stats: {
            total: number;
            waiting: number;
            completed: number;
        };
        nextPatient: {
            appointmentId: string;
            appointmentDate: string;
            patientName: string | null;
        } | null;
        waitingQueue: DoctorScheduleAppointment[];
        appointments: DoctorScheduleAppointment[];
    };
}

export async function getDoctorSchedule(
    date: string,
): Promise<DoctorScheduleResponse> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(
        `${API_URL}/appointments/doctor/schedule?date=${encodeURIComponent(date)}`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
            },
            cache: "no-store",
        },
    );

    const result: DoctorScheduleResponse = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to fetch doctor schedule.",
        );
    }

    return result;
}

export async function updateDoctorAppointmentStatus(
    appointmentId: string,
    status: "InProgress" | "Completed",
): Promise<{ success: boolean; message: string }> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(
        `${API_URL}/appointments/doctor/${encodeURIComponent(appointmentId)}/status`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ status }),
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to update appointment status.",
        );
    }

    return result;
}

export async function bookDoctorFollowUp(payload: {
    sourceAppointmentId: string;
    appointmentDate: string;
    reason?: string;
}): Promise<{ success: boolean; message: string }> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(`${API_URL}/appointments/doctor/follow-up`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to book follow-up appointment.",
        );
    }

    return result;
}
