
import { supabase } from "@/lib/supabase";
import type {
    DoctorPatient,
    TreatmentPlan,
    TreatmentPlanInput,
    TreatmentService,
    Medicine,
    PrescriptionInput,
    PrescriptionRecord,
    PostOpTemplate,
    PostOpInstruction,
    PostOpInstructionInput,
} from "@/types/doctorPlans";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function extractArray<T>(response: any, key: string): T[] {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.[key])) return response[key];
    if (Array.isArray(response?.data)) return response.data;
    if (Array.isArray(response?.data?.[key])) return response.data[key];
    if (Array.isArray(response?.data?.data?.[key])) return response.data.data[key];
    return [];
}

async function request<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {
    if (!API_URL) throw new Error("API URL is not configured.");

    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required. Please login again.");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            Authorization: `Bearer ${session.access_token}`,
            ...options.headers,
        },
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            result?.message ||
            result?.error ||
            `HTTP ${response.status}: Request failed - ${endpoint}`,
        );
    }

    if (
        result &&
        result.success === true &&
        Object.prototype.hasOwnProperty.call(result, "data")
    ) {
        return result.data as T;
    }

    return result as T;
}

const post = (data: unknown): RequestInit => ({
    method: "POST",
    body: JSON.stringify(data),
});

// Patients

export const getDoctorPatients = async (): Promise<DoctorPatient[]> => {
    const result = await request<unknown>("/doctor/clinical/patients");
    return extractArray<DoctorPatient>(result, "patients");
};

// Treatment Plans

export const getTreatmentServices = async (): Promise<TreatmentService[]> => {
    const result = await request<unknown>("/doctor/treatment-plans/services");
    return extractArray<TreatmentService>(result, "services");
};

export const getPatientTreatmentPlans = async (
    patientId: string,
): Promise<TreatmentPlan[]> => {
    const result = await request<unknown>(
        `/doctor/treatment-plans/patients/${encodeURIComponent(patientId)}`,
    );
    return extractArray<TreatmentPlan>(result, "plans");
};

export const getTreatmentPlan = (planId: string) =>
    request<TreatmentPlan>(
        `/doctor/treatment-plans/${encodeURIComponent(planId)}`,
    );

export const createTreatmentPlan = (data: TreatmentPlanInput) =>
    request<TreatmentPlan>("/doctor/treatment-plans", post(data));

export const updateTreatmentPlan = (
    planId: string,
    data: TreatmentPlanInput,
) =>
    request<TreatmentPlan>(
        `/doctor/treatment-plans/${encodeURIComponent(planId)}`,
        {
            method: "PUT",
            body: JSON.stringify(data),
        },
    );

export const deleteTreatmentPlan = (planId: string) =>
    request<{ message?: string }>(
        `/doctor/treatment-plans/${encodeURIComponent(planId)}`,
        { method: "DELETE" },
    );

export const sendTreatmentPlan = (planId: string) =>
    request<TreatmentPlan>(
        `/doctor/treatment-plans/${encodeURIComponent(planId)}/send`,
        { method: "PATCH" },
    );

// Medicines

export async function searchMedicines(query: string): Promise<Medicine[]> {
    const result = await request<any>(
        `/doctor/prescriptions/medicines?q=${encodeURIComponent(query)}`,
    );
    return extractArray<Medicine>(result, "medicines");
}

export async function createMedicine(data: {
    name: string;
    category: string;
    genericName?: string;
    strength?: string;
    dosageForm?: string;
    instructions?: string;
}): Promise<Medicine> {
    const result = await request<any>(
        "/doctor/prescriptions/medicines",
        post(data),
    );
    return result?.medicine ?? result;
}

// Prescriptions

export const getPatientPrescriptions = async (
    patientId: string,
): Promise<PrescriptionRecord[]> => {
    const result = await request<unknown>(
        `/doctor/prescriptions/patients/${encodeURIComponent(patientId)}`,
    );
    return extractArray<PrescriptionRecord>(result, "prescriptions");
};

export const createPrescription = (data: PrescriptionInput) =>
    request<PrescriptionRecord>("/doctor/prescriptions", post(data));

export const updatePrescription = (
    id: string,
    data: PrescriptionInput,
) =>
    request<PrescriptionRecord>(
        `/doctor/prescriptions/${encodeURIComponent(id)}`,
        {
            method: "PUT",
            body: JSON.stringify(data),
        },
    );

export const deletePrescription = (id: string) =>
    request<{ message?: string }>(
        `/doctor/prescriptions/${encodeURIComponent(id)}`,
        { method: "DELETE" },
    );

export const issuePrescription = (id: string) =>
    request<PrescriptionRecord>(
        `/doctor/prescriptions/${encodeURIComponent(id)}/issue`,
        { method: "PATCH" },
    );

export async function downloadPrescriptionPdf(id: string) {
    if (!API_URL) throw new Error("API URL is not configured.");

    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error("Authentication required.");
    }

    const endpoint = `/doctor/prescriptions/${encodeURIComponent(id)}/pdf`;

    const response = await fetch(`${API_URL}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${session.access_token}`,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(
            error?.message || `Could not download prescription PDF (${response.status}).`,
        );
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `prescription-${id}.pdf`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Post-Op Care

export const getPostOpTemplates = async (): Promise<PostOpTemplate[]> => {
    const result = await request<unknown>("/doctor/post-op/templates");
    return extractArray<PostOpTemplate>(result, "templates");
};

export const createPostOpTemplate = (data: Partial<PostOpTemplate>) =>
    request<PostOpTemplate>("/doctor/post-op/templates", post(data));

export const getPatientPostOpInstructions = async (
    patientId: string,
): Promise<PostOpInstruction[]> => {
    const result = await request<unknown>(
        `/doctor/post-op/patients/${encodeURIComponent(patientId)}`,
    );
    return extractArray<PostOpInstruction>(result, "instructions");
};

export const createPostOpInstruction = (
    planId: string,
    data: PostOpInstructionInput,
) =>
    request<PostOpInstruction>(
        `/doctor/treatment-plans/${encodeURIComponent(planId)}/post-op`,
        post(data),
    );

export const updatePostOpInstruction = (
    id: string,
    data: PostOpInstructionInput,
) =>
    request<PostOpInstruction>(
        `/doctor/post-op/${encodeURIComponent(id)}`,
        {
            method: "PUT",
            body: JSON.stringify(data),
        },
    );

export const deletePostOpInstruction = (id: string) =>
    request<{ message?: string }>(
        `/doctor/post-op/${encodeURIComponent(id)}`,
        { method: "DELETE" },
    );

export const publishPostOpInstruction = (id: string) =>
    request<PostOpInstruction>(
        `/doctor/post-op/${encodeURIComponent(id)}/publish`,
        { method: "PATCH" },
    );

export const archivePostOpInstruction = (id: string) =>
    request<PostOpInstruction>(
        `/doctor/post-op/${encodeURIComponent(id)}/archive`,
        { method: "PATCH" },
    );
