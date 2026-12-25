import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AdminCrmPatient {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    dateOfBirth: string | null;
    gender: string | null;
    bloodGroup: string | null;
    medicalIntake: {
        drugAllergies: string | null;
        hasBloodPressure: boolean;
        hasDiabetes: boolean;
        bloodThinners: boolean;
        dentalAnxietyLevel: string | null;
    } | null;
    totalVisits: number;
    noShowCount: number;
    outstandingBalance: number;
}

export interface AdminBillingAppointment {
    id: string;
    appointmentDate: string;
    status: string;
    totalAmount: number;
    depositAmount: number;
    paidAmount: number;
    dueAmount: number;
    paymentStatus: string;
    paymentOption: string;
    patient: { id: string; name: string; phone: string | null; email: string | null } | null;
    dentist: { id: string; name: string } | null;
    branch: { id: string; name: string } | null;
    appointmentServices: {
        id: string;
        serviceName: string;
        quantity: number;
        durationMins: number;
        unitPrice: number;
    }[];
    paymentTransactions: {
        id: string;
        gateway: string;
        tranId: string;
        amount: number;
        currency: string;
        status: string;
        verifiedAt: string | null;
        createdAt: string;
    }[];
}

export interface AdminDailyReconciliation {
    date: string;
    totalCollected: number;
    transactionCount: number;
    byGateway: Record<string, number>;
    transactions: {
        id: string;
        tranId: string;
        gateway: string;
        amount: number;
        currency: string;
        createdAt: string;
        patientName: string;
        appointmentId: string;
    }[];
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

export async function getAdminCrmPatients(
    search = "",
): Promise<AdminCrmPatient[]> {
    const token = await getAdminToken();
    const qs = search.trim()
        ? `?search=${encodeURIComponent(search.trim())}`
        : "";
    const res = await fetch(`${API_URL}/admin/billing/patients${qs}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load patient CRM.");
    }
    return json.data;
}

export async function getAdminBillingAppointments(
    patientId?: string,
): Promise<AdminBillingAppointment[]> {
    const token = await getAdminToken();
    const qs = patientId ? `?patientId=${encodeURIComponent(patientId)}` : "";
    const res = await fetch(`${API_URL}/admin/billing/appointments${qs}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load billing appointments.");
    }
    return json.data;
}

export interface AdminInvoiceDetail {
    invoiceNumber: string;
    appointmentId: string;
    appointmentDate: string;
    status: string;
    paymentStatus: string;
    paymentOption: string;
    totalAmount: number;
    depositAmount: number;
    paidAmount: number;
    dueAmount: number;
    patient: { id: string; name: string; phone: string | null; email: string | null } | null;
    dentist: { id: string; name: string } | null;
    branch: {
        id: string;
        name: string;
        address: string | null;
        phone: string | null;
    } | null;
    lineItems: {
        id: string;
        serviceName: string;
        quantity: number;
        durationMins: number;
        unitPrice: number;
    }[];
    transactions: {
        id: string;
        gateway: string;
        tranId: string;
        amount: number;
        currency: string;
        status: string;
        verifiedAt: string | null;
        createdAt: string;
    }[];
}

export async function getAdminAppointmentInvoice(
    appointmentId: string,
): Promise<AdminInvoiceDetail> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/billing/appointments/${encodeURIComponent(appointmentId)}/invoice`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load invoice.");
    }
    return json.data;
}

export async function settleAdminAppointment(
    appointmentId: string,
    payload: {
        paymentMethod: "Cash" | "CardPOS" | "MFS_QR" | "OnlineLink";
        amountPaid: number;
    },
): Promise<void> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/billing/appointments/${encodeURIComponent(appointmentId)}/settle`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to record payment.");
    }
}

export async function getAdminDailyReconciliation(
    date: string,
): Promise<AdminDailyReconciliation> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/billing/reconciliation?date=${encodeURIComponent(date)}`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load daily reconciliation.");
    }
    return json.data;
}
