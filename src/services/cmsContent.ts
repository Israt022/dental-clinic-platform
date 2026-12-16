import { supabase } from "@/lib/supabase";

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
