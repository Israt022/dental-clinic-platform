
import type { AppointmentStatus } from "./calendar.types";

export const CALENDAR_SLOT_MINUTES = 15;
export const CALENDAR_ROW_HEIGHT = 24;

export const CALENDAR_STATUSES: AppointmentStatus[] = [
    "Pending",
    "Confirmed",
    "CheckedIn",
    "InProgress",
    "Completed",
    "FollowUp",
    "Cancelled",
];

export const STATUS_LABELS: Record<AppointmentStatus, string> = {
    PendingLock: "Pending Lock",
    Pending: "Pending",
    Confirmed: "Confirmed",
    CheckedIn: "Checked In",
    InProgress: "In Progress",
    Completed: "Completed",
    FollowUp: "Follow Up",
    Cancelled: "Cancelled",
};

export const STATUS_STYLES: Record<AppointmentStatus, string> = {
    PendingLock: "border-slate-200 bg-slate-50 text-slate-600",
    Pending: "border-amber-200 bg-amber-50 text-amber-700",
    Confirmed: "border-blue-200 bg-blue-50 text-blue-700",
    CheckedIn: "border-purple-200 bg-purple-50 text-purple-700",
    InProgress: "border-teal-200 bg-teal-50 text-teal-700",
    Completed: "border-green-200 bg-green-50 text-green-700",
    FollowUp: "border-indigo-200 bg-indigo-50 text-indigo-700",
    Cancelled: "border-red-200 bg-red-50 text-red-700",
};

export function getMinutes(date: string) {
    const value = new Date(date);
    return value.getHours() * 60 + value.getMinutes();
}

export function formatCalendarTime(totalMinutes: number) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    const period = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;

    return `${String(displayHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function getCalendarSlots(
    startMinute: number,
    endMinute: number
): string[] {
    if (
        !Number.isFinite(startMinute) ||
        !Number.isFinite(endMinute) ||
        endMinute <= startMinute
    ) {
        return [];
    }

    const slots: string[] = [];

    for (
        let minute = startMinute;
        minute < endMinute;
        minute += CALENDAR_SLOT_MINUTES
    ) {
        slots.push(formatCalendarTime(minute));
    }

    return slots;
}

export function formatCalendarDate(date: Date) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");
}

export function getAppointmentDuration(
    start: string,
    end: string | null
) {
    if (!end) return 30;

    return Math.max(
        15,
        (new Date(end).getTime() - new Date(start).getTime()) / 60000
    );
}
