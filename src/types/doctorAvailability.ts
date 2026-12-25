export interface AvailabilityBranch {
    id: string;
    name: string;
    address?: string | null;
    timezone?: string;
}

export interface ScheduleBreak {
    id?: string;
    scheduleId?: string;
    startMinute: number;
    endMinute: number;
    label: string | null;
}

export interface WeeklyShift {
    id?: string;
    dentistId?: string;
    branchId?: string;
    dayOfWeek: number;
    startMinute: number;
    endMinute: number;
    isActive?: boolean;
    breaks: ScheduleBreak[];
}

export interface DentistLeave {
    id: string;
    dentistId: string;
    startAt: string;
    endAt: string;
    reason: string | null;
    createdAt?: string;
}

export interface ReceptionAlert {
    id: string;
    branchId: string | null;
    dentistId: string;
    type: string;
    title: string;
    message: string;
    appointmentIds: string[];
    isRead: boolean;
    readAt: string | null;
    createdAt: string;
}

export interface DoctorAvailabilityData {
    branches: AvailabilityBranch[];
    schedules: WeeklyShift[];
    leaves: DentistLeave[];
}

export interface DoctorAvailabilityResponse {
    success: boolean;
    message: string;
    data: DoctorAvailabilityData;
}

export interface WeeklyAvailabilityPayload {
    shifts: Array<{
        dayOfWeek: number;
        startMinute: number;
        endMinute: number;
        isActive: boolean;
        breaks: Array<{
            startMinute: number;
            endMinute: number;
            label?: string | null;
        }>;
    }>;
}


export interface LeavePayload {
    startAt: string;
    endAt: string;
    reason?: string | null;
}

export interface AvailabilityMutationResponse {
    success: boolean;
    message: string;
    data?: {
        schedules?: WeeklyShift[];
        leave?: DentistLeave;
        affectedAppointmentCount?: number;
    };
}

export interface ReceptionAlertsResponse {
    success: boolean;
    message: string;
    data: ReceptionAlert[];
}