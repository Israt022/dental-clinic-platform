"use client";

import { useState } from "react";
import Image from "next/image";
import { Edit3, Eye, EyeOff, Plus, Save, Trash2, X } from "lucide-react";

export interface AdminHeroBanner {
    id: string;
    heading: string;
    description: string;
    imageUrl: string;
    ctaLabel: string;
    ctaLink: string;
    isActive: boolean;
}

interface HeroBannerManagerProps {
    banners: AdminHeroBanner[];
    onSaveBanner: (banner: AdminHeroBanner) => void;
    onToggleBanner: (id: string) => void;
    onDeleteBanner: (id: string) => void;
}

function HeroBannerModal({
    editingBanner,
    onClose,
    onSave,
}: {
    editingBanner: AdminHeroBanner | null;
    onClose: () => void;
    onSave: (banner: AdminHeroBanner) => void;
}) {
    const [heading, setHeading] = useState(editingBanner?.heading ?? "");
    const [description, setDescription] = useState(
        editingBanner?.description ?? "",
    );
    const [imageUrl, setImageUrl] = useState(
        editingBanner?.imageUrl ?? "/images/hero/clinic-hero.jpg",
    );
    const [ctaLabel, setCtaLabel] = useState(
        editingBanner?.ctaLabel ?? "Book Appointment",
    );
    const [ctaLink, setCtaLink] = useState(editingBanner?.ctaLink ?? "/book");
    const [isActive, setIsActive] = useState(editingBanner?.isActive ?? true);
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        if (!heading.trim() || !description.trim() || !ctaLabel.trim()) {
            setError("Heading, description, and CTA label are required.");
            return;
        }
        onSave({
            id: editingBanner?.id ?? `hero-${Date.now()}`,
            heading: heading.trim(),
            description: description.trim(),
            imageUrl: imageUrl.trim() || "/images/hero/clinic-hero.jpg",
            ctaLabel: ctaLabel.trim(),
            ctaLink: ctaLink.trim() || "/book",
            isActive,
        });
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <h3 className="text-lg font-semibold text-navy">
                        {editingBanner
                            ? "Edit Homepage Hero Banner"
                            : "Add Homepage Hero Banner"}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-navy-muted hover:bg-ice"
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
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                CTA Label *
                            </span>
                            <input
                                type="text"
                                value={ctaLabel}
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
                                onChange={(e) => setCtaLink(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Hero Image Path (16:9)
                        </span>
                        <input
                            type="text"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                            className="size-4 accent-teal"
                        />
                        Enabled on Homepage Hero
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
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover"
                        >
                            <Save className="size-4" />
                            Save Banner
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function HeroBannerManager({
    banners,
    onSaveBanner,
    onToggleBanner,
    onDeleteBanner,
}: HeroBannerManagerProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState<AdminHeroBanner | null>(
        null,
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-border-clinical bg-white p-4 shadow-sm">
                <div>
                    <h2 className="text-base font-bold text-navy">
                        Homepage Hero Banners (P01 Sec 03)
                    </h2>
                    <p className="text-xs text-navy-muted">
                        Manage hero headings, 16:9 clinical imagery, and primary
                        CTAs.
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

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {banners.map((banner) => (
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
                        </div>
                        <div className="space-y-3 p-5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-sky">
                                    CTA: {banner.ctaLabel} ({banner.ctaLink})
                                </span>
                                <button
                                    type="button"
                                    onClick={() => onToggleBanner(banner.id)}
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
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
                                    {banner.isActive ? "Active" : "Disabled"}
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
                                    onClick={() => {
                                        setEditingBanner(banner);
                                        setModalOpen(true);
                                    }}
                                    className="inline-flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal"
                                >
                                    <Edit3 className="size-3.5" />
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onDeleteBanner(banner.id)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                                >
                                    <Trash2 className="size-3.5" />
                                    Delete
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {modalOpen && (
                <HeroBannerModal
                    key={editingBanner?.id ?? "new-banner"}
                    editingBanner={editingBanner}
                    onClose={() => setModalOpen(false)}
                    onSave={onSaveBanner}
                />
            )}
        </div>
    );
}
