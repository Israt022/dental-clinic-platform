import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AnalyticsSummaryResponse {
    branches: { id: string; name: string }[];
    filters: { branchId: string | null; days: number };
    kpis: {
        monthlyRevenue: number;
        previousMonthRevenue: number;
        revenueChangePercent: number;
        chairUtilizationPercent: number;
        activeChairsCount: number;
        bookingRatio: {
            total: number;
            online: number;
            walkIn: number;
            phone: number;
            onlinePercent: number;
            walkInPercent: number;
        };
        noShowRatePercent: number;
        noShowCount: number;
    };
    revenueByCategory: { category: string; revenue: number }[];
    doctorUtilization: {
        dentistId: string;
        name: string;
        appointments: number;
        bookedHours: number;
        utilizationPercent: number;
    }[];
}

export interface AuditLogEntry {
    id: string;
    action: string;
    ipAddress: string | null;
    device: string | null;
    createdAt: string;
    actor: {
        id: string;
        name: string;
        email: string | null;
        role: string;
    } | null;
}

export interface AuditLogsResponse {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    logs: AuditLogEntry[];
}

export interface ReminderLogsResponse {
    configured: boolean;
    message: string;
    logs: unknown[];
}

async function getAdminToken(): Promise<string> {
    if (!API_URL) throw new Error("API URL is not configured.");
    const {
        data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }
    return session.access_token;
}

export async function getAdminAnalyticsSummary(params: {
    branchId?: string;
    days?: number;
}): Promise<AnalyticsSummaryResponse> {
    const token = await getAdminToken();
    const qs = new URLSearchParams();
    if (params.branchId) qs.set("branchId", params.branchId);
    if (params.days) qs.set("days", String(params.days));
    const res = await fetch(
        `${API_URL}/admin/analytics/summary?${qs.toString()}`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load analytics summary.");
    }
    return json.data;
}

export async function getAdminAuditLogs(params: {
    search?: string;
    page?: number;
    limit?: number;
}): Promise<AuditLogsResponse> {
    const token = await getAdminToken();
    const qs = new URLSearchParams();
    if (params.search?.trim()) qs.set("search", params.search.trim());
    if (params.page) qs.set("page", String(params.page));
    if (params.limit) qs.set("limit", String(params.limit));
    const res = await fetch(
        `${API_URL}/admin/analytics/audit-logs?${qs.toString()}`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load audit logs.");
    }
    return json.data;
}

export async function getAdminReminderLogs(): Promise<ReminderLogsResponse> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/admin/analytics/reminders`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load reminder logs.");
    }
    return json.data;
}
