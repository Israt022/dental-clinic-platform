import { supabase } from "@/lib/supabase";
import type { DentalService, ServiceCategory } from "@/types/clinic";

export interface CmsBlogPost {
    id: string;
    title: string;
    slug: string;
    category: string;
    authorName: string;
    authorId?: string | null;
    excerpt: string;
    content: string;
    coverImageUrl: string;
    coverImagePublicId?: string | null;
    readTimeMins: number;
    isPublished: boolean;
    publishedAt?: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface CmsHeroBanner {
    id: string;
    heading: string;
    description: string;
    imageUrl: string;
    imagePublicId?: string | null;
    ctaLabel: string;
    ctaLink: string;
    displayOrder: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CmsFaqItem {
    id: string;
    question: string;
    answer: string;
    category: string;
    displayOrder: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getAccessToken(): Promise<string> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const {
        data: { session },
        error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.access_token) {
        throw new Error("Your session has expired. Please sign in again.");
    }

    return session.access_token;
}

async function cmsRequest<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<ApiResponse<T>> {
    const token = await getAccessToken();

    const response = await fetch(
        `${API_URL!.replace(/\/$/, "")}/cms/content${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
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

export async function uploadCmsImage(
    file: File,
    folder: "blog" | "hero",
): Promise<{ secureUrl: string; publicId: string }> {
    const token = await getAccessToken();
    const formData = new FormData();
    formData.append("folder", folder);
    formData.append("image", file);

    const response = await fetch(
        `${API_URL!.replace(/\/$/, "")}/cms/content/upload`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
            cache: "no-store",
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to upload image.");
    }

    return result.data as { secureUrl: string; publicId: string };
}

// Blog Posts
export async function getCmsBlogPosts(): Promise<CmsBlogPost[]> {
    const res = await cmsRequest<CmsBlogPost[]>("/blog");
    return res.data;
}

export async function createCmsBlogPost(payload: {
    title: string;
    slug: string;
    category: string;
    authorName: string;
    excerpt: string;
    content: string;
    coverImageUrl: string;
    coverImagePublicId?: string | null;
    readTimeMins: number;
    isPublished: boolean;
}) {
    return cmsRequest<CmsBlogPost>("/blog", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsBlogPost(
    id: string,
    payload: Partial<{
        title: string;
        slug: string;
        category: string;
        authorName: string;
        excerpt: string;
        content: string;
        coverImageUrl: string;
        coverImagePublicId: string | null;
        readTimeMins: number;
        isPublished: boolean;
    }>,
) {
    return cmsRequest<CmsBlogPost>(`/blog/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export async function toggleCmsBlogPublish(id: string, isPublished: boolean) {
    return cmsRequest<CmsBlogPost>(
        `/blog/${encodeURIComponent(id)}/publish`,
        {
            method: "PATCH",
            body: JSON.stringify({ isPublished }),
        },
    );
}

export async function deleteCmsBlogPost(id: string) {
    return cmsRequest<null>(`/blog/${encodeURIComponent(id)}`, {
        method: "DELETE",
    });
}

// Hero Banners
export async function getCmsHeroBanners(): Promise<CmsHeroBanner[]> {
    const res = await cmsRequest<CmsHeroBanner[]>("/hero");
    return res.data;
}

export async function createCmsHeroBanner(payload: {
    heading: string;
    description: string;
    imageUrl: string;
    imagePublicId?: string | null;
    ctaLabel: string;
    ctaLink: string;
    displayOrder: number;
    isActive: boolean;
}) {
    return cmsRequest<CmsHeroBanner>("/hero", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsHeroBanner(
    id: string,
    payload: Partial<{
        heading: string;
        description: string;
        imageUrl: string;
        imagePublicId: string | null;
        ctaLabel: string;
        ctaLink: string;
        displayOrder: number;
        isActive: boolean;
    }>,
) {
    return cmsRequest<CmsHeroBanner>(`/hero/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export async function deleteCmsHeroBanner(id: string) {
    return cmsRequest<null>(`/hero/${encodeURIComponent(id)}`, {
        method: "DELETE",
    });
}

// Clinical FAQs
export async function getCmsFaqs(): Promise<CmsFaqItem[]> {
    const res = await cmsRequest<CmsFaqItem[]>("/faqs");
    return res.data;
}

export async function createCmsFaq(payload: {
    question: string;
    answer: string;
    category: string;
    displayOrder: number;
    isActive: boolean;
}) {
    return cmsRequest<CmsFaqItem>("/faqs", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsFaq(
    id: string,
    payload: Partial<{
        question: string;
        answer: string;
        category: string;
        displayOrder: number;
        isActive: boolean;
    }>,
) {
    return cmsRequest<CmsFaqItem>(`/faqs/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export async function deleteCmsFaq(id: string) {
    return cmsRequest<null>(`/faqs/${encodeURIComponent(id)}`, {
        method: "DELETE",
    });
}

// Dental Services

export interface CmsDentalService extends DentalService {
    isActive: boolean;
    isCalculatorEnabled: boolean;
}

export type DentalServicePayload = {
    name: string;
    slug: string;
    category: ServiceCategory;
    shortDescription: string;
    overview: string;
    anesthesiaNote?: string;
    durationMins: number;
    bufferMins: number;
    basePrice: number;
    depositAmount: number;
    iconName?: string;
    isActive: boolean;
    isCalculatorEnabled: boolean;
    symptoms: string[];
    steps: DentalService["steps"];
    faqs: DentalService["faqs"];
    contraindications: string[];
    calculatorMeta: DentalService["calculatorMeta"];
    postOpSummary?: string;
};

function normalizeDentalService(
    service: Record<string, unknown>,
): CmsDentalService {
    const calculatorMeta =
        service.calculatorMeta as DentalService["calculatorMeta"] | null;

    return {
        ...(service as unknown as DentalService),
        basePrice: Number(service.basePrice ?? 0),
        depositRequired: Number(service.depositAmount ?? 0),
        anesthesiaNote: String(service.anesthesiaNote ?? ""),
        iconName: String(service.iconName ?? "Stethoscope"),
        postOpSummary: String(service.postOpSummary ?? ""),
        symptoms: Array.isArray(service.symptoms)
            ? (service.symptoms as string[])
            : [],
        steps: Array.isArray(service.steps)
            ? (service.steps as DentalService["steps"])
            : [],
        faqs: Array.isArray(service.faqs)
            ? (service.faqs as DentalService["faqs"])
            : [],
        contraindications: Array.isArray(service.contraindications)
            ? (service.contraindications as string[])
            : [],
        calculatorMeta: calculatorMeta ?? {
            supportsQuantity: false,
            unitLabel: "unit",
            maxQuantity: 1,
            materialTiers: [],
            supportsOrthoDuration: false,
            orthoDurationsMonths: [],
        },
        isActive: Boolean(service.isActive),
        isCalculatorEnabled: Boolean(service.isCalculatorEnabled),
    };
}

export async function getCmsDentalServices(filters?: {
    search?: string;
    category?: string;
    status?: string;
}): Promise<CmsDentalService[]> {
    const params = new URLSearchParams();

    if (filters?.search) {
        params.set("search", filters.search);
    }

    if (filters?.category && filters.category !== "All") {
        params.set("category", filters.category);
    }

    if (filters?.status && filters.status !== "All") {
        params.set("status", filters.status);
    }

    const query = params.toString();

    const result = await cmsRequest<Record<string, unknown>[]>(
        `/services${query ? `?${query}` : ""}`,
    );

    return (result.data ?? []).map(normalizeDentalService);
}

// Public Dental Services
export async function getPublicDentalServices(): Promise<CmsDentalService[]> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/public/content/services`,
        {
            method: "GET",
            cache: "no-store",
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to fetch dental services.",
        );
    }

    return (result.data ?? []).map(
        (service: Record<string, unknown>) =>
            normalizeDentalService(service),
    );
}

// Public Before & After Cases

export interface PublicBeforeAfterCase {
    id: string;
    title: string;
    diagnosis: string | null;
    treatmentDuration: string | null;
    beforeImageUrl: string;
    afterImageUrl: string;
    procedureTags: string[];
    dentist: {
        id: string;
        name: string;
    };
    service: {
        id: string;
        name: string;
        category: string;
    } | null;
}

export async function getPublicBeforeAfterCases(): Promise<
    PublicBeforeAfterCase[]
> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/public/content/cases`,
        {
            method: "GET",
            cache: "no-store",
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to fetch before and after cases.",
        );
    }

    return (result.data ?? []) as PublicBeforeAfterCase[];
}
export async function createCmsDentalService(
    payload: DentalServicePayload,
) {
    const result = await cmsRequest<Record<string, unknown>>("/services", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    return normalizeDentalService(result.data);
}

export async function updateCmsDentalService(
    id: string,
    payload: Partial<DentalServicePayload>,
) {
    const result = await cmsRequest<Record<string, unknown>>(
        `/services/${encodeURIComponent(id)}`,
        {
            method: "PATCH",
            body: JSON.stringify(payload),
        },
    );

    return normalizeDentalService(result.data);
}

export async function deleteCmsDentalService(id: string) {
    return cmsRequest<null>(
        `/services/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
        },
    );
}

export interface PublicDentist {
    id: string;
    name: string;
    avatar: string | null;
    credentials: string | null;
    specialty: string | null;
    yearsExperience: number | null;
    bio: string | null;
    languages: string[];
    dentistBranches: {
        branch: {
            id: string;
            name: string;
        };
    }[];
}

export async function getPublicDentists(): Promise<PublicDentist[]> {
    if (!API_URL) {
        throw new Error("API URL is not configured.");
    }

    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/public/content/doctors`,
        {
            method: "GET",
            cache: "no-store",
        },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch public dentists.");
    }

    return (result.data ?? []) as PublicDentist[];
}
export interface CmsPatientReview {
    id: string;
    patientName: string;
    serviceTag: string | null;
    comment: string;
    rating: number;
    isApproved: boolean;
    displayOrder: number;
    createdAt: string;
    updatedAt: string;
}

export interface CmsCareJourneyConfig {
    id: string;
    key: string;
    eyebrow: string;
    title: string;
    description: string;
    updatedAt: string;
}

export interface CmsCareJourneyStep {
    id: string;
    step: number;
    iconName: string;
    title: string;
    description: string;
    displayOrder: number;
    isActive: boolean;
}

export interface CmsSterilizationHighlight {
    id: string;
    title: string;
    detail: string;
    displayOrder: number;
    isActive: boolean;
}

export interface CmsCareJourney {
    config: CmsCareJourneyConfig | null;
    steps: CmsCareJourneyStep[];
    highlights: CmsSterilizationHighlight[];
}

// Patient Reviews
export async function getCmsPatientReviews(): Promise<CmsPatientReview[]> {
    const res = await cmsRequest<CmsPatientReview[]>("/reviews");
    return res.data;
}

export async function createCmsPatientReview(payload: {
    patientName: string;
    serviceTag?: string;
    comment: string;
    rating: number;
    displayOrder?: number;
}) {
    return cmsRequest<CmsPatientReview>("/reviews", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsPatientReview(
    id: string,
    payload: Partial<{
        patientName: string;
        serviceTag: string | null;
        comment: string;
        rating: number;
        displayOrder: number;
        isApproved: boolean;
    }>,
) {
    return cmsRequest<CmsPatientReview>(`/reviews/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export async function deleteCmsPatientReview(id: string) {
    return cmsRequest<null>(`/reviews/${encodeURIComponent(id)}`, {
        method: "DELETE",
    });
}

// Care Journey
export async function getCmsCareJourney(): Promise<CmsCareJourney> {
    const res = await cmsRequest<CmsCareJourney>("/care-journey");
    return res.data;
}

export async function updateCmsCareJourneyConfig(payload: {
    eyebrow: string;
    title: string;
    description: string;
}) {
    return cmsRequest<CmsCareJourneyConfig>("/care-journey/config", {
        method: "PUT",
        body: JSON.stringify(payload),
    });
}

export async function createCmsCareJourneyStep(payload: {
    step: number;
    iconName: string;
    title: string;
    description: string;
    displayOrder: number;
    isActive: boolean;
}) {
    return cmsRequest<CmsCareJourneyStep>("/care-journey/steps", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsCareJourneyStep(
    id: string,
    payload: Partial<Omit<CmsCareJourneyStep, "id">>,
) {
    return cmsRequest<CmsCareJourneyStep>(
        `/care-journey/steps/${encodeURIComponent(id)}`,
        {
            method: "PATCH",
            body: JSON.stringify(payload),
        },
    );
}

export async function deleteCmsCareJourneyStep(id: string) {
    return cmsRequest<null>(
        `/care-journey/steps/${encodeURIComponent(id)}`,
        { method: "DELETE" },
    );
}

export async function createCmsSterilizationHighlight(payload: {
    title: string;
    detail: string;
    displayOrder: number;
    isActive: boolean;
}) {
    return cmsRequest<CmsSterilizationHighlight>("/care-journey/highlights", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function updateCmsSterilizationHighlight(
    id: string,
    payload: Partial<Omit<CmsSterilizationHighlight, "id">>,
) {
    return cmsRequest<CmsSterilizationHighlight>(
        `/care-journey/highlights/${encodeURIComponent(id)}`,
        {
            method: "PATCH",
            body: JSON.stringify(payload),
        },
    );
}

export async function deleteCmsSterilizationHighlight(id: string) {
    return cmsRequest<null>(
        `/care-journey/highlights/${encodeURIComponent(id)}`,
        { method: "DELETE" },
    );
}