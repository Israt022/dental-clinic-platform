
export type TreatmentPlanStatus =
    | "DRAFT"
    | "PENDING_CONSENT"
    | "ACTIVE"
    | "COMPLETED"
    | "CANCELLED";

export type TreatmentConsentStatus =
    | "PENDING"
    | "ACCEPTED"
    | "DECLINED";

export type TreatmentPlanItemStatus =
    | "PENDING"
    | "IN_PROGRESS"
    | "COMPLETED"
    | "CANCELLED";

export interface DoctorPatient {
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    lastVisit?: string | null;
    latestAppointmentStatus?: string | null;
}

export interface TreatmentService {
    id: string;
    name: string;
    slug: string;
    category: string;
    durationMins: number;
    bufferMins: number;
    basePrice: number;
    depositAmount: number;
    isActive: boolean;
}

export interface TreatmentPlanItem {
    id: string;
    serviceId: string | null;
    service?: TreatmentService | null;
    procedureName: string;
    toothNumber: number | null;
    surface: string | null;
    visitNumber: number;
    price: number;
    status: TreatmentPlanItemStatus;
    notes: string | null;
    completedAt?: string | null;
}

export interface TreatmentPlan {
    id: string;
    patientId: string;
    dentistId: string;
    appointmentId?: string | null;
    title: string;
    diagnosis?: string | null;
    notes?: string | null;
    status: TreatmentPlanStatus;
    consentStatus: TreatmentConsentStatus;
    totalCost: number;
    depositAmount: number;
    consentedAt?: string | null;
    createdAt: string;
    updatedAt: string;
    patient?: DoctorPatient;
    items: TreatmentPlanItem[];
}

export interface TreatmentPlanItemInput {
    serviceId?: string | null;
    procedureName: string;
    toothNumber?: number | null;
    surface?: string | null;
    visitNumber: number;
    price: number;
    notes?: string | null;
}

export interface TreatmentPlanInput {
    patientId: string;
    appointmentId?: string | null;
    title: string;
    diagnosis?: string;
    notes?: string;
    items: TreatmentPlanItemInput[];
}

export interface Medicine {
    id: string;
    name: string;
    genericName?: string | null;
    strength?: string | null;
    dosageForm?: string | null;
    category?: string | null;
}

export interface PrescriptionItemInput {
    medicineId?: string;
    medicineName: string;
    strength?: string;
    dosage: string;
    frequency: string;
    duration: string;
    quantity?: string;
    instructions?: string;
}

export interface PrescriptionInput {
    patientId: string;
    appointmentId?: string | null;
    title: string;
    diagnosis?: string;
    notes?: string;
    items: PrescriptionItemInput[];
}

export interface PrescriptionRecord {
    id: string;
    patientId: string;
    title: string;
    diagnosis?: string | null;
    notes?: string | null;
    status: "DRAFT" | "ISSUED" | "CANCELLED";
    issuedAt?: string | null;
    createdAt: string;
    updatedAt?: string;
    items: PrescriptionItemInput[];
}

export interface PostOpTemplate {
    id: string;
    title: string;
    procedure: string;
    content: string;
    category?: string | null;
    isActive: boolean;
}

export type PostOpInstructionStatus =
    | "DRAFT"
    | "PUBLISHED"
    | "ARCHIVED";

export interface PostOpInstruction {
    id: string;
    patientId: string;
    dentistId: string;
    treatmentPlanItemId?: string | null;
    title: string;
    procedure: string;
    content: string;
    status: PostOpInstructionStatus;
    publishedAt?: string | null;
    archivedAt?: string | null;
    createdAt: string;
    updatedAt?: string;
}

export interface PostOpInstructionInput {
    patientId: string;
    treatmentPlanItemId?: string | null;
    title: string;
    procedure: string;
    content: string;
}
