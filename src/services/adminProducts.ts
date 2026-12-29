import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface AdminProductRecord {
    id: string;
    name: string;
    slug: string;
    category: string;
    shortDescription: string;
    description: string | null;
    price: number;
    imageUrl: string | null;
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
    inStock?: boolean;
    isActive?: boolean;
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

export async function getAdminProducts(): Promise<AdminProductRecord[]> {
    const token = await getAdminToken();
    const res = await fetch(`${API_URL}/admin/products`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load products.");
    }
    return json.data;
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
