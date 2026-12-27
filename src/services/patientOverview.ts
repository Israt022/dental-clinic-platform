import { getBookingAccessToken } from "@/services/appointments";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface PatientOverviewData {
    patient: {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        avatar: string | null;
        medicalIntake: {
            drugAllergies: string | null;
            hasBloodPressure: boolean;
            hasDiabetes: boolean;
            bloodThinners: boolean;
            dentalAnxietyLevel: string | null;
        } | null;
    } | null;
    nextAppointment: {
        id: string;
        appointmentDate: string;
        status: string;
        reason: string | null;
        dentist: { id: string; name: string; avatar: string | null } | null;
        branch: {
            id: string;
            name: string;
            address: string | null;
            phone: string | null;
        } | null;
        appointmentServices: { serviceName: string }[];
    } | null;
    kpis: {
        totalVisits: number;
        activeTreatmentProgress: number;
        pendingBalance: number;
        nextCleaningDueDate: string | null;
    };
    activePlan: {
        id: string;
        title: string;
        status: string;
        dentistName: string;
        totalItems: number;
        completedItems: number;
        progressPercent: number;
        items: {
            id: string;
            procedureName: string;
            toothNumber: number | null;
            visitNumber: number;
            status: string;
        }[];
    } | null;
    recentPrescriptions: {
        id: string;
        title: string;
        dentistName: string;
        date: string;
        status: string;
        medicineCount: number;
    }[];
    latestScans: {
        id: string;
        title: string;
        recordType: string;
        mimeType: string;
        recordedAt: string;
        signedUrl: string | null;
    }[];
}

export async function getPatientOverview(): Promise<PatientOverviewData> {
    const token = await getBookingAccessToken();
    if (!token) {
        throw new Error("Authentication required. Please login again.");
    }

    const res = await fetch(`${API_URL}/patient/overview`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });

    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load patient overview.");
    }

    return json.data as PatientOverviewData;
}
