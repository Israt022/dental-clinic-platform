"use client";

import { useState } from "react";
import Image from "next/image";
import {
    Edit3,
    Eye,
    EyeOff,
    ImageIcon,
    Loader2,
    Plus,
    Save,
    Trash2,
    Upload,
    X,
} from "lucide-react";
import { uploadCmsImage, type CmsHeroBanner } from "@/services/cmsContent";

export interface HeroBannerFormPayload {
    heading: string;
    description: string;
    imageUrl: string;
    imagePublicId: string | null;
    ctaLabel: string;
    ctaLink: string;
    displayOrder: number;
    isActive: boolean;
}

interface HeroBannerManagerProps {
    banners: CmsHeroBanner[];
    busyId: string | null;
    onSaveBanner: (
        payload: HeroBannerFormPayload,
        editingId?: string,
    ) => Promise<void>;
    onToggleBanner: (banner: CmsHeroBanner) => Promise<void>;
    onDeleteBanner: (banner: CmsHeroBanner) => Promise<void>;
}

function HeroBannerModal({
    editingBanner,
    nextOrder,
    onClose,
    onSave,
}: {
    editingBanner: CmsHeroBanner | null;
    nextOrder: number;
    onClose: () => void;
    onSave: (
        payload: HeroBannerFormPayload,
        editingId?: string,
    ) => Promise<void>;
}) {
    const [heading, setHeading] = useState(editingBanner?.heading ?? "");
    const [description, setDescription] = useState(
        editingBanner?.description ?? "",
    );
    const [imageUrl, setImageUrl] = useState(
        editingBanner?.imageUrl ?? "/images/hero/clinic-hero.jpg",
    );
    const [imagePublicId, setImagePublicId] = useState<string | null>(
        editingBanner?.imagePublicId ?? null,
    );
    const [ctaLabel, setCtaLabel] = useState(
        editingBanner?.ctaLabel ?? "Book Appointment",
    );
    const [ctaLink, setCtaLink] = useState(editingBanner?.ctaLink ?? "/book");
    const [displayOrder, setDisplayOrder] = useState(
        editingBanner?.displayOrder ?? nextOrder,
    );
    const [isActive, setIsActive] = useState(editingBanner?.isActive ?? true);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleFileUpload = async (
        e: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setUploading(true);
            setError("");
            const uploaded = await uploadCmsImage(file, "hero");
            setImageUrl(uploaded.secureUrl);
            setImagePublicId(uploaded.publicId);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to upload hero image.",
            );
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        if (!heading.trim() || !description.trim() || !ctaLabel.trim()) {
            setError("Heading, description, and CTA label are required.");
            return;
        }

        try {
            setSaving(true);
            await onSave(
                {
                    heading: heading.trim(),
                    description: description.trim(),
                    imageUrl: imageUrl.trim() || "/images/hero/clinic-hero.jpg",
                    imagePublicId,
                    ctaLabel: ctaLabel.trim(),
                    ctaLink: ctaLink.trim() || "/book",
                    displayOrder: Math.max(1, displayOrder),
                    isActive,
                },
                editingBanner?.id,
            );
            onClose();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to save hero banner.",
            );
        } finally {
            setSaving(false);
        }
    };

    const busy = uploading || saving;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !busy) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <h3 className="text-lg font-semibold text-navy">
                        {editingBanner
                            ? "Edit Homepage Hero Banner"
                            : "Add Homepage Hero Banner"}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={busy}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-navy-muted hover:bg-ice disabled:opacity-50"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Hero Heading *
                        </span>
                        <input
                            type="text"
                            value={heading}
                            disabled={busy}
                            onChange={(e) => setHeading(e.target.value)}
                            className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Description *
                        </span>
                        <textarea
                            rows={3}
                            value={description}
                            disabled={busy}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                CTA Label *
                            </span>
                            <input
                                type="text"
                                value={ctaLabel}
                                disabled={busy}
                                onChange={(e) => setCtaLabel(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                CTA Link
                            </span>
                            <input
                                type="text"
                                value={ctaLink}
                                disabled={busy}
                                onChange={(e) => setCtaLink(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Display Order
                            </span>
                            <input
                                type="number"
                                min={1}
                                value={displayOrder}
                                disabled={busy}
                                onChange={(e) =>
                                    setDisplayOrder(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>
                    </div>

                    {/* Hero Image Upload (Cloudinary) */}
                    <div className="space-y-2.5 rounded-xl border border-border-clinical bg-ice p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-navy">
                                Hero Image (16:9 Cloudinary Upload or URL)
                            </span>
                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-hover">
                                {uploading ? (
                                    <Loader2 className="size-3.5 animate-spin" />
                                ) : (
                                    <Upload className="size-3.5" />
                                )}
                                <span>
                                    {uploading
                                        ? "Uploading..."
                                        : "Upload to Cloudinary"}
                                </span>
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp,image/avif"
                                    disabled={busy}
                                    onChange={handleFileUpload}
                                    className="sr-only"
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="relative aspect-video overflow-hidden rounded-lg border border-border-clinical bg-white">
                                <Image
                                    src={
                                        imageUrl ||
                                        "/images/hero/clinic-hero.jpg"
                                    }
                                    alt="Hero preview"
                                    fill
                                    sizes="200px"
                                    className="object-cover"
                                />
                            </div>
                            <input
                                type="text"
                                value={imageUrl}
                                disabled={busy}
                                onChange={(e) => {
                                    setImageUrl(e.target.value);
                                    setImagePublicId(null);
                                }}
                                className="h-10 rounded-lg border border-border-clinical bg-white px-3 text-xs text-navy outline-none focus:border-teal sm:col-span-2"
                            />
                        </div>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                        <input
                            type="checkbox"
                            checked={isActive}
                            disabled={busy}
                            onChange={(e) => setIsActive(e.target.checked)}
                            className="size-4 accent-teal"
                        />
                        Enabled on Homepage Hero Carousel
                    </label>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={busy}
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={busy}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                        >
                            {saving ? (
                                <Loader2 className="size-4 animate-spin" />
                            ) : (
                                <Save className="size-4" />
                            )}
                            {saving ? "Saving..." : "Save Banner"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function HeroBannerManager({
    banners,
    busyId,
    onSaveBanner,
    onToggleBanner,
    onDeleteBanner,
}: HeroBannerManagerProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState<CmsHeroBanner | null>(
        null,
    );

    const sortedBanners = [...banners].sort(
        (a, b) => a.displayOrder - b.displayOrder,
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-border-clinical bg-white p-4 shadow-sm">
                <div>
                    <h2 className="text-base font-bold text-navy">
                        Homepage Hero Banners (P01 Sec 03)
                    </h2>
                    <p className="text-xs text-navy-muted">
                        Manage carousel banners, display order, 16:9 imagery,
                        and primary CTAs.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setEditingBanner(null);
                        setModalOpen(true);
                    }}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-4 text-sm font-semibold text-white hover:bg-teal-hover"
                >
                    <Plus className="size-4" />
                    Add Hero Banner
                </button>
            </div>

            {sortedBanners.length === 0 ? (
                <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                    <ImageIcon className="mx-auto size-10 text-navy-muted" />
                    <h3 className="mt-4 font-semibold text-navy">
                        No hero banners configured
                    </h3>
                    <p className="mt-1 text-sm text-navy-muted">
                        Add a hero banner to display in the homepage carousel.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {sortedBanners.map((banner) => {
                        const isBusy = busyId === banner.id;
                        return (
                            <article
                                key={banner.id}
                                className="overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm"
                            >
                                <div className="relative aspect-video bg-ice">
                                    <Image
                                        src={banner.imageUrl}
                                        alt={banner.heading}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                    <span className="absolute left-3 top-3 rounded bg-navy/85 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                                        Order #{banner.displayOrder}
                                    </span>
                                </div>
                                <div className="space-y-3 p-5">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-sky">
                                            CTA: {banner.ctaLabel} (
                                            {banner.ctaLink})
                                        </span>
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() =>
                                                void onToggleBanner(banner)
                                            }
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold disabled:opacity-50 ${
                                                banner.isActive
                                                    ? "bg-emerald-50 text-emerald-700"
                                                    : "bg-ice text-navy-muted"
                                            }`}
                                        >
                                            {banner.isActive ? (
                                                <Eye className="size-3.5" />
                                            ) : (
                                                <EyeOff className="size-3.5" />
                                            )}
                                            {banner.isActive
                                                ? "Active"
                                                : "Disabled"}
                                        </button>
                                    </div>
                                    <h3 className="text-lg font-bold text-navy">
                                        {banner.heading}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-navy-muted">
                                        {banner.description}
                                    </p>
                                    <div className="flex justify-end gap-2 border-t border-border-clinical pt-3">
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() => {
                                                setEditingBanner(banner);
                                                setModalOpen(true);
                                            }}
                                            className="inline-flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal disabled:opacity-50"
                                        >
                                            <Edit3 className="size-3.5" />
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() =>
                                                void onDeleteBanner(banner)
                                            }
                                            className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                                        >
                                            <Trash2 className="size-3.5" />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            {modalOpen && (
                <HeroBannerModal
                    key={editingBanner?.id ?? "new-banner"}
                    editingBanner={editingBanner}
                    nextOrder={banners.length + 1}
                    onClose={() => setModalOpen(false)}
                    onSave={onSaveBanner}
                />
            )}
        </div>
    );
}
