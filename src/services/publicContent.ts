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
