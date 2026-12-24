import { getBookingAccessToken } from "@/services/appointments";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface BillingLineItem {
    id: string;
    serviceName: string;
    quantity: number;
    durationMins: number;
    unitPrice: number;
}

export interface BillingTransaction {
    id: string;
    gateway: string;
    tranId: string;
    valId: string | null;
    bankTranId: string | null;
    amount: number;
    currency: string;
    status: string;
    cardType: string | null;
    cardIssuer: string | null;
    verifiedAt: string | null;
    createdAt: string;
}

export interface PatientInvoice {
    id: string;
    invoiceNumber: string;
    appointmentId: string;
    date: string;
    treatment: string;
    dentistName: string;
    branchName: string;
    totalAmount: number;
    depositAmount: number;
    paidAmount: number;
    dueAmount: number;
    paymentOption: "Deposit" | "PayAtClinic";
    paymentStatus: string;
    appointmentStatus: string;
    canPayOnline: boolean;
    lineItems: BillingLineItem[];
    transactions: BillingTransaction[];
}

export interface PatientBillingData {
    summary: {
        totalPaid: number;
        outstandingBalance: number;
        totalInvoices: number;
        nextDueDate: string | null;
    };
    invoices: PatientInvoice[];
}

export async function getPatientBilling(): Promise<PatientBillingData> {
    const token = await getBookingAccessToken();
    if (!token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(`${API_URL}/patient/billing`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to fetch billing and invoices."
        );
    }

    return result.data as PatientBillingData;
}
