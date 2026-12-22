import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface PatientAppointment {
    id: string;
    appointmentDate: string;
    reason: string | null;
    status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
    dentist: {
        id: string;
        name: string;
        avatar: string | null;
    };
}

export interface PatientAppointmentsResponse {
    success: boolean;
    message: string;
    data: {
        stats: {
            total: number;
            upcoming: number;
            completed: number;
        };
        upcomingAppointments: PatientAppointment[];
        pastAppointments: PatientAppointment[];
    };
}

export async function getPatientAppointments(): Promise<PatientAppointmentsResponse> {
    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(`${API_URL}/appointments/mine`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
        },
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