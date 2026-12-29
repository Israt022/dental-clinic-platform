"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
    AlertCircle,
    Edit3,
    Loader2,
    Plus,
    RefreshCw,
    Search,
    ShoppingBag,
    Trash2,
    X,
} from "lucide-react";
import {
    createAdminProduct,
    deleteAdminProduct,
    getAdminProducts,
    updateAdminProduct,
    type AdminProductRecord,
} from "@/services/adminProducts";
import { SelectDropdown } from "@/components/shared/SelectDropdown";

export default function AdminProductsCmsPage() {
    const [products, setProducts] = useState<AdminProductRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] =
        useState<AdminProductRecord | null>(null);
    const [saving, setSaving] = useState(false);

    const [name, setName] = useState("");
    const [category, setCategory] = useState("Oral Hygiene");
    const [shortDescription, setShortDescription] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [inStock, setInStock] = useState(true);
    const [isActive, setIsActive] = useState(true);

    const loadProducts = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAdminProducts();
            setProducts(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to load products.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadProducts();
    }, [loadProducts]);

    const categoryOptions = useMemo(() => {
        const unique = Array.from(new Set(products.map((p) => p.category))).sort(
            (a, b) => a.localeCompare(b),
        );
        return [
            { value: "All", label: "All Categories" },
            ...unique.map((c) => ({ value: c, label: c })),
        ];
    }, [products]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return products.filter((p) => {
            const matchesCat =
                categoryFilter === "All" || p.category === categoryFilter;
            const matchesSearch =
                !q ||
                `${p.name} ${p.category} ${p.shortDescription}`
                    .toLowerCase()
                    .includes(q);
            return matchesCat && matchesSearch;
        });
    }, [products, categoryFilter, search]);

    const openCreate = () => {
        setEditingProduct(null);
        setName("");
        setCategory("Oral Hygiene");
        setShortDescription("");
        setPrice("");
        setImageUrl("");
        setInStock(true);
        setIsActive(true);
        setModalOpen(true);
    };

    const openEdit = (p: AdminProductRecord) => {
        setEditingProduct(p);
        setName(p.name);
        setCategory(p.category);
        setShortDescription(p.shortDescription);
        setPrice(String(p.price));
        setImageUrl(p.imageUrl ?? "");
        setInStock(p.inStock);
        setIsActive(p.isActive);
        setModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const numericPrice = Number(price);
        if (
            !name.trim() ||
            !category.trim() ||
            !shortDescription.trim() ||
            !Number.isFinite(numericPrice) ||
            numericPrice < 0
        ) {
            toast.error("Please fill in all required product fields.");
            return;
        }
        setSaving(true);
        try {
            if (editingProduct) {
                const updated = await updateAdminProduct(editingProduct.id, {
                    name: name.trim(),
                    category: category.trim(),
                    shortDescription: shortDescription.trim(),
                    price: numericPrice,
                    imageUrl: imageUrl.trim(),
                    inStock,
                    isActive,
                });
                setProducts((prev) =>
                    prev.map((p) => (p.id === updated.id ? updated : p)),
                );
                toast.success("Product updated.");
            } else {
                const created = await createAdminProduct({
                    name: name.trim(),
                    category: category.trim(),
                    shortDescription: shortDescription.trim(),
                    price: numericPrice,
                    imageUrl: imageUrl.trim() || undefined,
                    inStock,
                    isActive,
                });
                setProducts((prev) => [created, ...prev]);
                toast.success("Product created.");
            }
            setModalOpen(false);
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to save product.",
            );
        } finally {
            setSaving(false);
        }
    };

    const handleToggleActive = async (p: AdminProductRecord) => {
        try {
            const updated = await updateAdminProduct(p.id, {
                isActive: !p.isActive,
            });
            setProducts((prev) =>
                prev.map((item) => (item.id === updated.id ? updated : item)),
            );
            toast.success(
                updated.isActive ? "Product activated." : "Product hidden.",
            );
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Update failed.");
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteAdminProduct(id);
            setProducts((prev) => prev.filter((p) => p.id !== id));
            toast.success("Product deleted.");
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Delete failed.");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <ShoppingBag className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Shop Products
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Manage oral-care products shown dynamically on the public /shop catalog.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => void loadProducts()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-canvas"
                    >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Refresh
                    </button>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover"
                    >
                        <Plus className="h-4 w-4" />
                        Add Product
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-clinical bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search products..."
                        className="h-10 w-full rounded-xl border border-border-clinical bg-canvas pl-10 pr-4 text-sm text-navy outline-none focus:border-teal"
                    />
                </div>
                <SelectDropdown
                    value={categoryFilter}
                    onChange={setCategoryFilter}
                    options={categoryOptions}
                    className="sm:w-52"
                    ariaLabel="Filter by product category"
                />
            </div>

            {error && (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {error}
                </div>
            )}

            {loading ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="h-56 animate-pulse rounded-2xl border border-border-clinical bg-white"
                        />
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border-clinical bg-white p-10 text-center text-sm text-navy-muted">
                    No products found. Click &ldquo;Add Product&rdquo; to add an oral-care item.
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filtered.map((product) => (
                        <div
                            key={product.id}
                            className="flex flex-col justify-between rounded-2xl border border-border-clinical bg-white p-5 shadow-xs"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                                        {product.category}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => void handleToggleActive(product)}
                                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                            product.isActive
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-slate-100 text-slate-600"
                                        }`}
                                    >
                                        {product.isActive ? "Active" : "Hidden"}
                                    </button>
                                </div>
                                <h3 className="mt-3 text-base font-bold text-navy">
                                    {product.name}
                                </h3>
                                <p className="mt-1 text-xs text-navy-muted">
                                    {product.shortDescription}
                                </p>
                                <p className="mt-2 text-sm font-bold text-navy tabular-nums">
                                    ৳{product.price.toLocaleString("en-BD")}
                                </p>
                            </div>
                            <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                                <button
                                    type="button"
                                    onClick={() => openEdit(product)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal"
                                >
                                    <Edit3 className="h-3.5 w-3.5" />
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => void handleDelete(product.id)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h2 className="text-base font-bold text-navy">
                                {editingProduct ? "Edit Product" : "Add Product"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="mt-4 space-y-3 text-xs">
                            <div>
                                <label className="mb-1 block font-semibold text-navy">
                                    Product Name *
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1 block font-semibold text-navy">
                                        Category *
                                    </label>
                                    <input
                                        type="text"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block font-semibold text-navy">
                                        Price (BDT) *
                                    </label>
                                    <input
                                        type="number"
                                        min={0}
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm tabular-nums"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="mb-1 block font-semibold text-navy">
                                    Short Description *
                                </label>
                                <textarea
                                    rows={2}
                                    value={shortDescription}
                                    onChange={(e) => setShortDescription(e.target.value)}
                                    className="w-full rounded-xl border border-border-clinical bg-canvas p-3 text-sm"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block font-semibold text-navy">
                                    Image URL (Optional)
                                </label>
                                <input
                                    type="url"
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    placeholder="https://..."
                                    className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="flex gap-5 pt-1">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={inStock}
                                        onChange={(e) => setInStock(e.target.checked)}
                                    />
                                    In Stock
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={isActive}
                                        onChange={(e) => setIsActive(e.target.checked)}
                                    />
                                    Visible on /shop
                                </label>
                            </div>
                        </div>
                        <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                            >
                                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                                {editingProduct ? "Update Product" : "Create Product"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
