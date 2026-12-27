
import { supabase } from "@/lib/supabase";
import type {
    CalendarAppointment,
    CalendarChair,
    CalendarFilters,
    CreateChairPayload,
    UpdateChairPayload,
    UpdateAppointmentStatusPayload,
    WaitingRoomPatient,
    CalendarApiResponse,
    CalendarScheduleData,
} from "@/components/dashboard/admin/calendar/calendar.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getAccessToken() {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    return session.access_token;
}

async function request<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {
    const token = await getAccessToken();

    const response = await fetch(`${API_URL}/appointments${path}`, {
        ...options,
        cache: "no-store",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
        },
    });

    const result: CalendarApiResponse<T> = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Request failed.");
    }

    return result.data;
}

export async function getCalendarAppointments(
    filters: CalendarFilters
): Promise<CalendarAppointment[]> {
    const params = new URLSearchParams({
        from: filters.from,
        to: filters.to,
    });

    if (filters.branchId) params.set("branchId", filters.branchId);
    if (filters.dentistId) params.set("dentistId", filters.dentistId);
    if (filters.chairId) params.set("chairId", filters.chairId);
    if (filters.status) params.set("status", filters.status);

    return request(`/calendar?${params.toString()}`);
}

export async function getCalendarChairs(
    branchId?: string
): Promise<CalendarChair[]> {
    const query = branchId
        ? `?branchId=${encodeURIComponent(branchId)}`
        : "";

    return request(`/chairs${query}`);
}

export async function getWaitingRoom(
    date: string
): Promise<WaitingRoomPatient[]> {
    return request(
        `/calendar/waiting-room?date=${encodeURIComponent(date)}`
    );
}

export async function createCalendarChair(
    payload: CreateChairPayload
): Promise<CalendarChair> {
    return request("/chairs", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCalendarChair(
    payload: UpdateChairPayload
): Promise<CalendarChair> {
    const { id, ...body } = payload;

    return request(`/chairs/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
    });
}

export async function updateCalendarAppointmentStatus(
    payload: UpdateAppointmentStatusPayload
): Promise<CalendarAppointment> {
    const { id, status } = payload;

    return request(`/calendar/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
    });
}

export async function getCalendarSchedule(
    branchId: string,
    date: string
): Promise<CalendarScheduleData> {
    if (!branchId) {
        throw new Error("Please select a branch.");
    }

    const query = new URLSearchParams({ branchId, date });

    return request<CalendarScheduleData>(
        `/calendar/schedule?${query.toString()}`
    );
}

export async function rescheduleCalendarAppointment(
    id: string,
    payload: { appointmentDate: string; chairId?: string },
): Promise<CalendarAppointment> {
    return request(`/calendar/${encodeURIComponent(id)}/reschedule`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export async function createWalkInBooking(payload: {
    bookingType: "WalkIn" | "Phone";
    patientName: string;
    patientPhone: string;
    branchId: string;
    dentistId: string;
    chairId?: string;
    appointmentDate: string;
    durationMins?: number;
    reason?: string;
}): Promise<unknown> {
    return request("/calendar/walk-in", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}