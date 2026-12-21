
export interface PatientMedicalIntake {
    id?: string;
    drugAllergies: string | null;
    hasBloodPressure: boolean;
    hasDiabetes: boolean;
    isPregnant: boolean | null;
    currentMedications: string | null;
    bloodThinners: boolean;
    chronicConditions: string | null;
    dentalAnxietyLevel: string | null;
    privacyConsent?: boolean;
}

export interface PatientProfile {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    avatar: string | null;
    dateOfBirth: string | null;
    gender: string | null;
    bloodGroup: string | null;
    address: string | null;
    emergencyContactName: string | null;
    emergencyContactPhone: string | null;
    insuranceProvider: string | null;
    insurancePolicyId: string | null;
    reminderSms: boolean;
    reminderWhatsapp: boolean;
    reminderEmail: boolean;
    medicalIntake: PatientMedicalIntake | null;
}

export interface PatientProfileForm {
    firstName: string;
    lastName: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    bloodGroup: string;
    address: string;
    emergencyName: string;
    emergencyPhone: string;
    allergies: string;
    conditions: string;
    medications: string;
    dentalAnxiety: string;
    reminderEmail: boolean;
    reminderSms: boolean;
    reminderWhatsapp: boolean;
}

export interface PatientProfileResponse {
    success: boolean;
    message?: string;
    data: PatientProfile;
}

export interface UpdatePatientProfilePayload {
    name?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: string;
    avatar?: string;
    address?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    reminderEmail?: boolean;
    reminderSms?: boolean;
    reminderWhatsapp?: boolean;
    medicalIntake?: Partial<PatientMedicalIntake>;
}
