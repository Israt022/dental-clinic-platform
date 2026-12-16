"use client";

import { useState } from "react";
import Image from "next/image";
import {
    BookOpen,
    Edit3,
    Eye,
    EyeOff,
    Loader2,
    Plus,
    Save,
    Search,
    Trash2,
    Upload,
    X,
} from "lucide-react";
import { uploadCmsImage, type CmsBlogPost } from "@/services/cmsContent";

export interface BlogPostFormPayload {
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
}

interface BlogPostsManagerProps {
    posts: CmsBlogPost[];
    busyId: string | null;
    onSavePost: (
        payload: BlogPostFormPayload,
        editingId?: string,
    ) => Promise<void>;
    onTogglePublish: (post: CmsBlogPost) => Promise<void>;
    onDeletePost: (post: CmsBlogPost) => Promise<void>;
}

const COVER_PRESETS = [
    "/images/blog/cbct-scan.jpg",
    "/images/blog/aligners-vs-braces.jpg",
    "/images/blog/post-op-care.jpg",
];

function slugify(value: string) {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}

function BlogPostModal({
    editingPost,
    onClose,
    onSave,
}: {
    editingPost: CmsBlogPost | null;
    onClose: () => void;
    onSave: (payload: BlogPostFormPayload, editingId?: string) => Promise<void>;
}) {
    const [title, setTitle] = useState(editingPost?.title ?? "");
    const [slug, setSlug] = useState(editingPost?.slug ?? "");
    const [category, setCategory] = useState(
        editingPost?.category ?? "Oral Hygiene",
    );
    const [authorName, setAuthorName] = useState(
        editingPost?.authorName ?? "Dr. Ariful Hassan",
    );
    const [excerpt, setExcerpt] = useState(editingPost?.excerpt ?? "");
    const [content, setContent] = useState(editingPost?.content ?? "");
    const [coverImageUrl, setCoverImageUrl] = useState(
        editingPost?.coverImageUrl ?? COVER_PRESETS[0],
    );
    const [coverImagePublicId, setCoverImagePublicId] = useState<string | null>(
        editingPost?.coverImagePublicId ?? null,
    );
    const [readTimeMins, setReadTimeMins] = useState(
        editingPost?.readTimeMins ?? 4,
    );
    const [isPublished, setIsPublished] = useState(
        editingPost?.isPublished ?? true,
    );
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
            const uploaded = await uploadCmsImage(file, "blog");
            setCoverImageUrl(uploaded.secureUrl);
            setCoverImagePublicId(uploaded.publicId);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to upload cover image.",
            );
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        const finalSlug = slug.trim() || slugify(title);
        if (!title.trim() || !finalSlug || !excerpt.trim() || !content.trim()) {
            setError("Title, slug, excerpt, and article content are required.");
            return;
        }

        try {
            setSaving(true);
            await onSave(
                {
                    title: title.trim(),
                    slug: finalSlug,
                    category: category.trim() || "Oral Hygiene",
                    authorName: authorName.trim() || "Clinic Editorial Team",
                    excerpt: excerpt.trim(),
                    content: content.trim(),
                    coverImageUrl: coverImageUrl.trim() || COVER_PRESETS[0],
                    coverImagePublicId,
                    readTimeMins: Math.max(1, readTimeMins),
                    isPublished,
                },
                editingPost?.id,
            );
            onClose();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to save post.",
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
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <h3 className="text-lg font-semibold text-navy">
                        {editingPost ? "Edit Blog Post" : "Create Blog Post"}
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
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block sm:col-span-2">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Article Title *
                            </span>
                            <input
                                type="text"
                                value={title}
                                disabled={busy}
                                onChange={(e) => {
                                    setTitle(e.target.value);
                                    if (!editingPost) {
                                        setSlug(slugify(e.target.value));
                                    }
                                }}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                URL Slug *
                            </span>
                            <input
                                type="text"
                                value={slug}
                                disabled={busy}
                                onChange={(e) => setSlug(slugify(e.target.value))}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Category
                            </span>
                            <input
                                type="text"
                                value={category}
                                disabled={busy}
                                onChange={(e) => setCategory(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Author Name
                            </span>
                            <input
                                type="text"
                                value={authorName}
                                disabled={busy}
                                onChange={(e) => setAuthorName(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Read Time (mins)
                            </span>
                            <input
                                type="number"
                                min={1}
                                value={readTimeMins}
                                disabled={busy}
                                onChange={(e) =>
                                    setReadTimeMins(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>
                    </div>

                    {/* Cover Image Upload (Cloudinary) or Preset */}
                    <div className="space-y-2.5 rounded-xl border border-border-clinical bg-ice p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-navy">
                                Cover Image (Cloudinary Upload or URL)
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
                                    src={coverImageUrl || COVER_PRESETS[0]}
                                    alt="Cover preview"
                                    fill
                                    sizes="200px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <input
                                    type="text"
                                    value={coverImageUrl}
                                    disabled={busy}
                                    onChange={(e) => {
                                        setCoverImageUrl(e.target.value);
                                        setCoverImagePublicId(null);
                                    }}
                                    placeholder="https://res.cloudinary.com/... or /images/blog/..."
                                    className="h-10 w-full rounded-lg border border-border-clinical bg-white px-3 text-xs text-navy outline-none focus:border-teal"
                                />
                                <div className="flex flex-wrap gap-1.5">
                                    {COVER_PRESETS.map((preset) => (
                                        <button
                                            key={preset}
                                            type="button"
                                            disabled={busy}
                                            onClick={() => {
                                                setCoverImageUrl(preset);
                                                setCoverImagePublicId(null);
                                            }}
                                            className="rounded border border-border-clinical bg-white px-2 py-1 text-[11px] text-navy-muted hover:border-teal hover:text-teal"
                                        >
                                            {preset.split("/").pop()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                        <input
                            type="checkbox"
                            checked={isPublished}
                            disabled={busy}
                            onChange={(e) => setIsPublished(e.target.checked)}
                            className="size-4 accent-teal"
                        />
                        Publish immediately on /blog
                    </label>

                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Excerpt *
                        </span>
                        <textarea
                            rows={2}
                            value={excerpt}
                            disabled={busy}
                            onChange={(e) => setExcerpt(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Article Content *
                        </span>
                        <textarea
                            rows={4}
                            value={content}
                            disabled={busy}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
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
                            {saving
                                ? "Saving..."
                                : editingPost
                                  ? "Save Post"
                                  : "Create Post"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function BlogPostsManager({
    posts,
    busyId,
    onSavePost,
    onTogglePublish,
    onDeletePost,
}: BlogPostsManagerProps) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState<CmsBlogPost | null>(null);

    const filtered = posts.filter((post) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            post.title.toLowerCase().includes(q) ||
            post.category.toLowerCase().includes(q) ||
            post.authorName.toLowerCase().includes(q);
        const matchesStatus =
            statusFilter === "All" ||
            (statusFilter === "Published" && post.isPublished) ||
            (statusFilter === "Draft" && !post.isPublished);
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-3 rounded-2xl border border-border-clinical bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-navy-muted" />
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search blog posts..."
                            className="h-11 w-full rounded-xl border border-border-clinical bg-canvas pl-10 pr-4 text-sm text-navy outline-none focus:border-teal"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        aria-label="Filter blog posts by status"
                        className="h-11 rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none focus:border-teal sm:w-40"
                    >
                        <option value="All">All Posts</option>
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                    </select>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        setEditingPost(null);
                        setModalOpen(true);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-4 text-sm font-semibold text-white hover:bg-teal-hover"
                >
                    <Plus className="size-4" />
                    New Blog Post
                </button>
            </div>

            {filtered.length === 0 ? (
                <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                    <BookOpen className="mx-auto size-10 text-navy-muted" />
                    <h3 className="mt-4 font-semibold text-navy">
                        No blog posts found
                    </h3>
                    <p className="mt-1 text-sm text-navy-muted">
                        Create a new post or adjust your search and status
                        filters.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((post) => {
                        const isBusy = busyId === post.id;
                        return (
                            <article
                                key={post.id}
                                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm"
                            >
                                <div>
                                    <div className="relative aspect-video bg-ice">
                                        <Image
                                            src={post.coverImageUrl}
                                            alt={post.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center justify-between gap-2 text-xs">
                                            <span className="rounded-full bg-mint px-2.5 py-0.5 font-semibold text-teal">
                                                {post.category}
                                            </span>
                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() =>
                                                    void onTogglePublish(post)
                                                }
                                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold disabled:opacity-50 ${
                                                    post.isPublished
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : "bg-amber/10 text-amber"
                                                }`}
                                            >
                                                {post.isPublished ? (
                                                    <Eye className="size-3" />
                                                ) : (
                                                    <EyeOff className="size-3" />
                                                )}
                                                {post.isPublished
                                                    ? "Published"
                                                    : "Draft"}
                                            </button>
                                        </div>
                                        <h3 className="mt-3 text-base font-bold text-navy">
                                            {post.title}
                                        </h3>
                                        <p className="mt-1 line-clamp-2 text-xs text-navy-muted">
                                            {post.excerpt}
                                        </p>
                                        <p className="mt-2 text-[11px] text-navy-muted/80">
                                            By {post.authorName} •{" "}
                                            {post.readTimeMins} min read
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-end gap-2 border-t border-border-clinical px-5 py-3">
                                    <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() => {
                                            setEditingPost(post);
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
                                        onClick={() => void onDeletePost(post)}
                                        className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                                    >
                                        <Trash2 className="size-3.5" />
                                        Delete
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            {modalOpen && (
                <BlogPostModal
                    key={editingPost?.id ?? "new-post"}
                    editingPost={editingPost}
                    onClose={() => setModalOpen(false)}
                    onSave={onSavePost}
                />
            )}
        </div>
    );
}
