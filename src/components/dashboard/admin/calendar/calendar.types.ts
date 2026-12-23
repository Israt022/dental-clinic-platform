
export type AppointmentStatus =
    | "PendingLock"
    | "Pending"
    | "Confirmed"
    | "CheckedIn"
    | "InProgress"
    | "Completed"
    | "FollowUp"
    | "Cancelled";

export interface CalendarAppointment {
    id: string;
    patientId: string | null;
    patientName: string;
    patientPhone: string | null;
    dentistId: string;
    dentistName: string;
    serviceName: string;
    branchId: string | null;
    branchName: string | null;
    chairId: string | null;
    chairName: string | null;
    appointmentDate: string;
    appointmentEnd: string | null;
    status: AppointmentStatus;
    totalAmount: number;
    paymentStatus: string;
}

export interface CalendarChair {
    id: string;
    branchId: string;
    name: string;
    code: string;
    isActive: boolean;
}

export interface CalendarDoctor {
    id: string;
    name: string;
    avatar: string | null;
    email: string | null;
    phone: string | null;
}

export interface CalendarBranch {
    id: string;
    name: string;
    slug: string;
    address: string | null;
    phone: string | null;
    timezone: string;
}

export interface WaitingRoomPatient extends CalendarAppointment {
    waitingSince?: string;
}

export interface CalendarFilters {
    from: string;
    to: string;
    branchId?: string;
    dentistId?: string;
    chairId?: string;
    status?: AppointmentStatus;
}

export interface CreateChairPayload {
    branchId: string;
    name: string;
    code: string;
}

export interface UpdateChairPayload {
    id: string;
    name?: string;
    code?: string;
    isActive?: boolean;
}

export interface UpdateAppointmentStatusPayload {
    id: string;
    status: AppointmentStatus;
}

export interface CalendarApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export interface AppointmentDrawerProps {
    open: boolean;
    onClose: () => void;
    doctors: CalendarDoctor[];
    selectedDate: string;
    onCreated: () => void;
}

export interface ChairManagementModalProps {
    open: boolean;
    onClose: () => void;
    branches: CalendarBranch[];
    chairs: CalendarChair[];
    onRefresh: () => void;
}

export interface ScheduleBreak {
    id: string;
    startMinute: number;
    endMinute: number;
}

export interface DoctorWorkingSchedule {
    id: string;
    startMinute: number;
    endMinute: number;
    breaks: ScheduleBreak[];
}

export interface DoctorLeave {
    startAt: string;
    endAt: string;
}

export interface CalendarScheduleDoctor {
    id: string;
    name: string;
    avatar: string | null;
    schedules: DoctorWorkingSchedule[];
    leaves: DoctorLeave[];
}

export interface CalendarScheduleBranch {
    id: string;
    name: string;
    timezone: string;
}

export interface CalendarScheduleData {
    date: string;
    branch: CalendarScheduleBranch;
    dayOfWeek: number;
    startMinute: number | null;
    endMinute: number | null;
    doctors: CalendarScheduleDoctor[];
    chairs: CalendarChair[];
}
