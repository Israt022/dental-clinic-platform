
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AdminOverviewStats {
    totalPatients: number;
    todayAppointments: number;
    activeDoctors: number;
    monthlyRevenue: number;
}

export interface AdminOverviewAppointment {
    id: string;
    appointmentDate: string;
    appointmentEnd: string | null;
    status: string;
    patient: {
        id: string | null;
        name: string;
        phone: string | null;
        avatar: string | null;
    };
    dentist: {
        id: string;
        name: string;
    };
    service: {
        id: string;
        name: string;
    } | null;
    branch: {
        id: string;
        name: string;
    } | null;
    paymentStatus: string;
    totalAmount: number;
}

export interface AdminOverviewActivity {
    id: string;
    action: string;
    ipAddress: string | null;
    device: string | null;
    createdAt: string;
    actor: {
        id: string;
        name: string;
        role: string;
        avatar: string | null;
    } | null;
}

export interface AdminOverviewResponse {
    generatedAt: string;
    timezone: string;
    currency: string;
    stats: AdminOverviewStats;
    todayAppointments: AdminOverviewAppointment[];
    recentActivities: AdminOverviewActivity[];
}

async function getAdminToken(): Promise<string> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const {
        data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    return session.access_token;
}

export async function getAdminOverview(): Promise<AdminOverviewResponse> {
    const token = await getAdminToken();

    const res = await fetch(`${API_URL}/admin/overview`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    const json = await res.json();

    if (!res.ok || !json.success) {
        throw new Error(
            json.message || "Failed to load admin overview.",
        );
    }

    return json.data;
}
