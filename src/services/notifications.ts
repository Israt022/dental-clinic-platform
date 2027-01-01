import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface NotificationRecord {
    id: string;
    recipientId: string;
    recipientRole: string | null;
    title: string;
    message: string;
    type: string;
    entityType: string | null;
    entityId: string | null;
    actionUrl: string | null;
    isRead: boolean;
    readAt: string | null;
    createdAt: string;
}

export interface NotificationsListResponse {
    notifications: NotificationRecord[];
    unreadCount: number;
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

async function getAccessToken(): Promise<string> {
    if (!API_URL) throw new Error("API URL is not configured.");
    const {
        data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) {
        throw new Error("Authentication required.");
    }
    return session.access_token;
}

export async function getNotifications(params?: {
    page?: number;
    limit?: number;
}): Promise<NotificationsListResponse> {
    const token = await getAccessToken();
    const qs = new URLSearchParams();
    if (params?.page) qs.set("page", String(params.page));
    if (params?.limit) qs.set("limit", String(params.limit));
    const res = await fetch(`${API_URL}/notifications?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load notifications.");
    }
    return json.data;
}

export async function getUnreadNotificationCount(): Promise<number> {
    const token = await getAccessToken();
    const res = await fetch(`${API_URL}/notifications/unread-count`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to fetch unread count.");
    }
    return json.data?.unreadCount ?? 0;
}

export async function markNotificationRead(id: string): Promise<void> {
    const token = await getAccessToken();
    const res = await fetch(
        `${API_URL}/notifications/${encodeURIComponent(id)}/read`,
        {
            method: "PATCH",
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to mark notification read.");
    }
}

export async function markAllNotificationsRead(): Promise<void> {
    const token = await getAccessToken();
    const res = await fetch(`${API_URL}/notifications/read-all`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to mark all as read.");
    }
}
