import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface CareJourneyConfigDto {
    id: string;
    key: string;
    eyebrow: string;
    title: string;
    description: string;
    isActive: boolean;
}

export interface CareJourneyStepDto {
    id: string;
    step: number;
    iconName: string;
    title: string;
    description: string;
    displayOrder: number;
    isActive: boolean;
}

export interface HygieneHighlightDto {
    id: string;
    title: string;
    detail: string;
    displayOrder: number;
    isActive: boolean;
}

export interface AdminCareJourneyData {
    config: CareJourneyConfigDto | null;
    steps: CareJourneyStepDto[];
    highlights: HygieneHighlightDto[];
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

export async function getAdminCareJourney(): Promise<AdminCareJourneyData> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/cms/clinic/care-journey`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load Care Journey CMS.");
    }
    return json.data;
}

export async function saveCareJourneyConfig(payload: {
    eyebrow: string;
    title: string;
    description: string;
    isActive: boolean;
}): Promise<CareJourneyConfigDto> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/cms/clinic/care-journey/config`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to save section settings.");
    }
    return json.data;
}

export async function createCareJourneyStep(payload: {
    title: string;
    description: string;
    step: number;
    displayOrder: number;
    iconName: string;
    isActive: boolean;
}): Promise<CareJourneyStepDto> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/cms/clinic/care-journey/steps`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to create journey step.");
    }
    return json.data;
}

export async function updateCareJourneyStep(
    id: string,
    payload: Partial<CareJourneyStepDto>,
): Promise<CareJourneyStepDto> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/care-journey/steps/${encodeURIComponent(id)}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update journey step.");
    }
    return json.data;
}

export async function deleteCareJourneyStep(id: string): Promise<void> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/care-journey/steps/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete journey step.");
    }
}

export async function createHygieneHighlight(payload: {
    title: string;
    detail: string;
    displayOrder: number;
    isActive: boolean;
}): Promise<HygieneHighlightDto> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/cms/clinic/care-journey/highlights`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to create hygiene highlight.");
    }
    return json.data;
}

export async function updateHygieneHighlight(
    id: string,
    payload: Partial<HygieneHighlightDto>,
): Promise<HygieneHighlightDto> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/care-journey/highlights/${encodeURIComponent(id)}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update hygiene highlight.");
    }
    return json.data;
}

export async function deleteHygieneHighlight(id: string): Promise<void> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/cms/clinic/care-journey/highlights/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete hygiene highlight.");
    }
}
