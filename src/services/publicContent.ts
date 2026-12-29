import type {
    CmsBlogPost,
    CmsFaqItem,
    CmsHeroBanner,
} from "@/services/cmsContent";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function publicFetch<T>(endpoint: string): Promise<T> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/public/content${endpoint}`,
        { cache: "no-store" },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load public content.");
    }

    return result.data as T;
}

export async function getPublicBlogPosts(): Promise<CmsBlogPost[]> {
    return publicFetch<CmsBlogPost[]>("/blog");
}

export async function getPublicHeroBanners(): Promise<CmsHeroBanner[]> {
    return publicFetch<CmsHeroBanner[]>("/hero");
}

export async function getPublicFaqs(): Promise<CmsFaqItem[]> {
    return publicFetch<CmsFaqItem[]>("/faqs");
}
export interface PublicPatientReview {
    id: string;
    patientName: string;
    patientAvatar?: string | null;
    serviceTag: string | null;
    comment: string;
    rating: number;
    createdAt: string;
}

export interface PublicCareJourney {
    config: {
        eyebrow: string;
        title: string;
        description: string;
        isActive?: boolean;
    } | null;
    steps: {
        id: string;
        step: number;
        iconName: string;
        title: string;
        description: string;
    }[];
    highlights: {
        id: string;
        title: string;
        detail: string;
    }[];
}

async function fetchPublicContent<T>(endpoint: string): Promise<T> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
        throw new Error("API URL is not configured.");
    }

    const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/public/content/${endpoint}`,
        { method: "GET", cache: "no-store" },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch public content.");
    }

    return result.data as T;
}

export function getPublicPatientReviews(): Promise<PublicPatientReview[]> {
    return fetchPublicContent<PublicPatientReview[]>("reviews");
}

export function getPublicCareJourney(): Promise<PublicCareJourney> {
    return fetchPublicContent<PublicCareJourney>("care-journey");
}