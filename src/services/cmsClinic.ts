
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

export interface CmsClinicBranch {
    id: string;
    name: string;
    slug: string;
    address: string;
    phone: string | null;
    timezone: string;
    isActive: boolean;
    dentists: { dentistId: string }[];
    chairs: {
        id: string;
        name: string;
        code: string;
        isActive: boolean;
    }[];
    _count: { appointments: number };
}

export interface CmsDentist {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    avatar: string | null;
    isActive: boolean;

    dateOfBirth: string | null;
    gender: string | null;
    address: string | null;

    // Professional Profile
    credentials: string | null;
    specialty: string | null;
    licenseNo: string | null;
    yearsExperience: number | null;
    bio: string | null;
    languages: string[];
    isPublic: boolean;

    dentistBranches: {
        branchId: string;
        branch: CmsClinicBranch;
    }[];

    dentistSchedules: {
        id: string;
        branchId: string;
        dayOfWeek: number;
        startMinute: number;
        endMinute: number;
        isActive: boolean;
        breaks: {
            id: string;
            startMinute: number;
            endMinute: number;
            label: string | null;
        }[];
    }[];
}

export interface CmsDentistProfilePayload {
    name?: string;
    phone?: string | null;
    credentials?: string | null;
    specialty?: string | null;
    licenseNo?: string | null;
    yearsExperience?: number | null;
    bio?: string | null;
    languages?: string[];
    isPublic?: boolean;
}

export interface CmsSchedulePayload {
    dayOfWeek: number;
    startMinute: number;
    endMinute: number;
    isActive: boolean;
    breaks: {
        startMinute: number;
        endMinute: number;
        label?: string;
    }[];
}

async function cmsClinicRequest<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<ApiResponse<T>> {
    if (!API_URL) throw new Error("API URL is not configured.");

    const { data: { session }, error } =
        await supabase.auth.getSession();

    if (error || !session?.access_token) {
        throw new Error("Your session has expired. Please sign in again.");
    }

    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/cms/clinic${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
                ...options.headers,
            },
            cache: "no-store",
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong.");
    }

    return result as ApiResponse<T>;
}

export async function getCmsBranches() {
    const res = await cmsClinicRequest<CmsClinicBranch[]>("/branches");
    return res.data;
}

export async function getCmsDentists() {
    const res = await cmsClinicRequest<CmsDentist[]>("/dentists");
    return res.data;
}

export async function createCmsBranch(payload: {
    name: string;
    slug: string;
    address: string;
    phone?: string;
    timezone?: string;
}) {
    return cmsClinicRequest<CmsClinicBranch>("/branches", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsBranch(
    id: string,
    payload: Partial<CmsClinicBranch>,
) {
    return cmsClinicRequest<CmsClinicBranch>(`/branches/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsDentistProfile(
    dentistId: string,
    payload: CmsDentistProfilePayload,
) {
    return cmsClinicRequest<CmsDentist>(
        `/dentists/${dentistId}/profile`,
        {
            method: "PATCH",
            body: JSON.stringify(payload),
        },
    );
}

export async function updateDentistBranches(
    dentistId: string,
    branchIds: string[],
) {
    return cmsClinicRequest(`/dentists/${dentistId}/branches`, {
        method: "PUT",
        body: JSON.stringify({ branchIds }),
    });
}

export async function updateDentistSchedules(
    dentistId: string,
    branchId: string,
    schedules: CmsSchedulePayload[],
) {
    return cmsClinicRequest(
        `/dentists/${dentistId}/schedules`,
        {
            method: "PUT",
            body: JSON.stringify({ branchId, schedules }),
        },
    );
}
export async function createClinicChair(
    branchId: string,
    payload: { name: string; code: string },
) {
    return cmsClinicRequest(`/branches/${branchId}/chairs`, {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateClinicChair(
    chairId: string,
    payload: { name?: string; code?: string; isActive?: boolean },
) {
    return cmsClinicRequest(`/chairs/${chairId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}
