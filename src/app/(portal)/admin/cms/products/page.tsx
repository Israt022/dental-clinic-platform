"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
    AlertCircle,
    Edit3,
    Loader2,
    Plus,
    RefreshCw,
    Search,
    ShoppingBag,
    Tag,
    Trash2,
    UploadCloud,
    X,
} from "lucide-react";
import {
    createAdminProduct,
    createAdminProductCategory,
    deleteAdminProduct,
    deleteAdminProductCategory,
    getAdminProductCategories,
    getAdminProducts,
    updateAdminProduct,
    updateAdminProductCategory,
    uploadAdminProductImage,
    type AdminProductCategory,
    type AdminProductRecord,
} from "@/services/adminProducts";
import { SelectDropdown } from "@/components/shared/SelectDropdown";

export default function AdminProductsCmsPage() {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [products, setProducts] = useState<AdminProductRecord[]>([]);
    const [categories, setCategories] = useState<AdminProductCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    // Category creation state
    const [newCategoryName, setNewCategoryName] = useState("");
    const [creatingCategory, setCreatingCategory] = useState(false);

    // Product modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] =
        useState<AdminProductRecord | null>(null);
    const [saving, setSaving] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [shortDescription, setShortDescription] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [imagePublicId, setImagePublicId] = useState("");
    const [inStock, setInStock] = useState(true);
    const [isActive, setIsActive] = useState(true);

    const loadAll = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [prods, cats] = await Promise.all([
                getAdminProducts(),
                getAdminProductCategories(),
            ]);
            setProducts(prods);
            setCategories(cats);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load products and categories.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadAll();
    }, [loadAll]);

    const activeCategoryOptions = useMemo(
        () =>
            categories
                .filter((c) => c.isActive)
                .map((c) => ({ value: c.name, label: c.name })),
        [categories],
    );

    const filterCategoryOptions = useMemo(
        () => [
            { value: "All", label: "All Categories" },
            ...categories.map((c) => ({ value: c.name, label: c.name })),
        ],
        [categories],
    );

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

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;
        setCreatingCategory(true);
        try {
            const created = await createAdminProductCategory({
                name: newCategoryName.trim(),
            });
            setCategories((prev) =>
                [...prev, created].sort((a, b) => a.name.localeCompare(b.name)),
            );
            setNewCategoryName("");
            toast.success("Category created.");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to create category.",
            );
        } finally {
            setCreatingCategory(false);
        }
    };

    const handleToggleCategory = async (cat: AdminProductCategory) => {
        try {
            const updated = await updateAdminProductCategory(cat.id, {
                isActive: !cat.isActive,
            });
            setCategories((prev) =>
                prev.map((c) => (c.id === updated.id ? updated : c)),
            );
            toast.success(
                updated.isActive ? "Category activated." : "Category hidden.",
            );
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Update failed.");
        }
    };

    const handleDeleteCategory = async (id: string) => {
        try {
            await deleteAdminProductCategory(id);
            setCategories((prev) => prev.filter((c) => c.id !== id));
            toast.success("Category deleted.");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Cannot delete category.",
            );
        }
    };

    const openCreate = () => {
        setEditingProduct(null);
        setName("");
        setCategory(activeCategoryOptions[0]?.value ?? "");
        setShortDescription("");
        setPrice("");
        setImageUrl("");
        setImagePublicId("");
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
        setImagePublicId(p.imagePublicId ?? "");
        setInStock(p.inStock);
        setIsActive(p.isActive);
        setModalOpen(true);
    };

    const handleImageUpload = async (file: File | null) => {
        if (!file) return;
        const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
        if (!allowed.includes(file.type)) {
            toast.error("Only JPG, PNG, WEBP, or AVIF images are allowed.");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image must be 5 MB or smaller.");
            return;
        }
        setUploadingImage(true);
        try {
            const uploaded = await uploadAdminProductImage(file);
            setImageUrl(uploaded.secureUrl);
            setImagePublicId(uploaded.publicId);
            toast.success("Image uploaded to Cloudinary.");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Image upload failed.",
            );
        } finally {
            setUploadingImage(false);
        }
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
                    imagePublicId: imagePublicId.trim(),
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
                    imagePublicId: imagePublicId.trim() || undefined,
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
                            Shop Products &amp; Categories
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Upload product images to Cloudinary and manage dynamic categories for /shop.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => void loadAll()}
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

            {/* Category Management */}
            <div className="rounded-2xl border border-border-clinical bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-teal" />
                        <h2 className="text-sm font-bold text-navy">
                            Product Categories ({categories.length})
                        </h2>
                    </div>
                    <form
                        onSubmit={handleCreateCategory}
                        className="flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            placeholder="New category name..."
                            className="h-9 rounded-xl border border-border-clinical bg-canvas px-3 text-xs text-navy outline-none focus:border-teal"
                        />
                        <button
                            type="submit"
                            disabled={creatingCategory}
                            className="inline-flex h-9 items-center gap-1 rounded-xl bg-navy px-3 text-xs font-semibold text-white hover:bg-navy/90 disabled:opacity-60"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Add
                        </button>
                    </form>
                </div>
                {categories.length === 0 ? (
                    <p className="mt-3 text-xs text-navy-muted">
                        No categories yet. Add a category above before creating products.
                    </p>
                ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <div
                                key={cat.id}
                                className="inline-flex items-center gap-2 rounded-full border border-border-clinical bg-canvas px-3 py-1 text-xs"
                            >
                                <span
                                    className={`font-semibold ${
                                        cat.isActive
                                            ? "text-navy"
                                            : "text-slate-400 line-through"
                                    }`}
                                >
                                    {cat.name}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => void handleToggleCategory(cat)}
                                    className="text-[10px] font-semibold text-teal hover:underline"
                                >
                                    {cat.isActive ? "Hide" : "Show"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => void handleDeleteCategory(cat.id)}
                                    className="text-rose-500 hover:text-rose-700"
                                    title="Delete category"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Product Search & Filter */}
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
                    options={filterCategoryOptions}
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
                            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-xs"
                        >
                            <div>
                                <div className="aspect-[16/10] w-full bg-ice">
                                    {product.imageUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                                            <ShoppingBag className="h-8 w-8" />
                                        </div>
                                    )}
                                </div>
                                <div className="p-5">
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
                            </div>
                            <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3">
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
                        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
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
                            {/* Cloudinary Image Upload */}
                            <div>
                                <label className="mb-1 block font-semibold text-navy">
                                    Product Image
                                </label>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-border-clinical bg-canvas">
                                        {imageUrl ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={imageUrl}
                                                alt="Preview"
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <UploadCloud className="h-6 w-6 text-slate-400" />
                                        )}
                                    </div>
                                    <div className="space-y-1.5">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept=".jpg,.jpeg,.png,.webp,.avif"
                                            className="hidden"
                                            onChange={(e) =>
                                                void handleImageUpload(
                                                    e.target.files?.[0] ?? null,
                                                )
                                            }
                                        />
                                        <button
                                            type="button"
                                            disabled={uploadingImage}
                                            onClick={() => fileInputRef.current?.click()}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical bg-canvas px-3 py-1.5 font-semibold text-navy hover:border-teal disabled:opacity-60"
                                        >
                                            {uploadingImage ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            ) : (
                                                <UploadCloud className="h-3.5 w-3.5" />
                                            )}
                                            {uploadingImage
                                                ? "Uploading..."
                                                : imageUrl
                                                  ? "Replace Image"
                                                  : "Upload Image"}
                                        </button>
                                        {imageUrl && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setImageUrl("");
                                                    setImagePublicId("");
                                                }}
                                                className="ml-2 text-rose-600 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        )}
                                        <p className="text-[11px] text-navy-muted">
                                            JPG, PNG, WEBP, or AVIF (max 5 MB)
                                        </p>
                                    </div>
                                </div>
                            </div>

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
                                    <SelectDropdown
                                        value={category}
                                        onChange={setCategory}
                                        options={activeCategoryOptions}
                                        placeholder="Select category"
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
                                disabled={saving || uploadingImage}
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
