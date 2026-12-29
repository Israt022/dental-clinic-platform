import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AdminProductCategory {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AdminProductRecord {
    id: string;
    name: string;
    slug: string;
    category: string;
    shortDescription: string;
    description: string | null;
    price: number;
    imageUrl: string | null;
    imagePublicId: string | null;
    imagePosX: number;
    imagePosY: number;
    inStock: boolean;
    isActive: boolean;
    displayOrder: number;
    createdAt: string;
    updatedAt: string;
}

export interface ProductPayload {
    name: string;
    category: string;
    shortDescription: string;
    description?: string;
    price: number;
    imageUrl?: string;
    imagePublicId?: string;
    imagePosX?: number;
    imagePosY?: number;
    inStock?: boolean;
    isActive?: boolean;
}

export interface PaginatedProductsResponse {
    data: AdminProductRecord[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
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

// --- Image Upload ---
export async function uploadAdminProductImage(
    file: File,
): Promise<{ secureUrl: string; publicId: string }> {
    const token = await getAdminToken();
    const formData = new FormData();
    formData.append("image", file);
    const res = await fetch(`${API_URL}/admin/products/upload-image`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to upload product image.");
    }
    return json.data;
}

// --- Categories ---
export async function getAdminProductCategories(): Promise<AdminProductCategory[]> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/admin/products/categories`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load categories.");
    }
    return json.data;
}

export async function createAdminProductCategory(payload: {
    name: string;
    description?: string;
}): Promise<AdminProductCategory> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/admin/products/categories`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to create category.");
    }
    return json.data;
}

export async function updateAdminProductCategory(
    id: string,
    payload: { name?: string; description?: string; isActive?: boolean },
): Promise<AdminProductCategory> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/products/categories/${encodeURIComponent(id)}`,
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
        throw new Error(json.message || "Failed to update category.");
    }
    return json.data;
}

export async function deleteAdminProductCategory(id: string): Promise<void> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/products/categories/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete category.");
    }
}

// --- Products ---
export async function getAdminProducts(params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
}): Promise<PaginatedProductsResponse> {
    const token = await getAdminToken();
    const qs = new URLSearchParams();
    if (params?.page) qs.set("page", String(params.page));
    if (params?.limit) qs.set("limit", String(params.limit));
    if (params?.category && params.category !== "All") {
        qs.set("category", params.category);
    }
    if (params?.search?.trim()) qs.set("search", params.search.trim());
    const res = await fetch(`${API_URL}/admin/products?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load products.");
    }
    return {
        data: json.data,
        meta: json.meta ?? {
            total: json.data.length,
            page: 1,
            limit: 12,
            totalPages: 1,
        },
    };
}

export async function createAdminProduct(
    payload: ProductPayload,
): Promise<AdminProductRecord> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/admin/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to create product.");
    }
    return json.data;
}

export async function updateAdminProduct(
    id: string,
    payload: Partial<ProductPayload>,
): Promise<AdminProductRecord> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/products/${encodeURIComponent(id)}`,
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
        throw new Error(json.message || "Failed to update product.");
    }
    return json.data;
}

export async function deleteAdminProduct(id: string): Promise<void> {
    const token = await getAdminToken();
    const res = await fetch(
        `${API_URL}/admin/products/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        },
    );
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete product.");
    }
}
