"use client";

import { useState } from "react";
import Image from "next/image";
import {
    Edit3,
    Eye,
    EyeOff,
    Plus,
    Save,
    Search,
    Trash2,
    X,
} from "lucide-react";

export interface AdminBlogPost {
    id: string;
    title: string;
    slug: string;
    category: string;
    authorName: string;
    excerpt: string;
    content: string;
    coverImage: string;
    readTimeMins: number;
    isPublished: boolean;
    publishedLabel: string;
}

interface BlogPostsManagerProps {
    posts: AdminBlogPost[];
    onSavePost: (post: AdminBlogPost) => void;
    onTogglePublish: (id: string) => void;
    onDeletePost: (id: string) => void;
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
    editingPost: AdminBlogPost | null;
    onClose: () => void;
    onSave: (post: AdminBlogPost) => void;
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
    const [coverImage, setCoverImage] = useState(
        editingPost?.coverImage ?? COVER_PRESETS[0],
    );
    const [readTimeMins, setReadTimeMins] = useState(
        editingPost?.readTimeMins ?? 4,
    );
    const [isPublished, setIsPublished] = useState(
        editingPost?.isPublished ?? true,
    );
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        const finalSlug = slug.trim() || slugify(title);
        if (!title.trim() || !finalSlug || !excerpt.trim() || !content.trim()) {
            setError("Title, slug, excerpt, and article content are required.");
            return;
        }

        onSave({
            id: editingPost?.id ?? `post-${Date.now()}`,
            title: title.trim(),
            slug: finalSlug,
            category: category.trim() || "Oral Hygiene",
            authorName: authorName.trim() || "Clinic Editorial Team",
            excerpt: excerpt.trim(),
            content: content.trim(),
            coverImage: coverImage.trim() || COVER_PRESETS[0],
            readTimeMins: Math.max(1, readTimeMins),
            isPublished,
            publishedLabel:
                editingPost?.publishedLabel ?? "Demo Draft • Dec 2026",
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
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <h3 className="text-lg font-semibold text-navy">
                        {editingPost ? "Edit Blog Post" : "Create Blog Post"}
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
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block sm:col-span-2">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Article Title *
                            </span>
                            <input
                                type="text"
                                value={title}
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
                                onChange={(e) => setAuthorName(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Cover Image (16:9 Preset)
                            </span>
                            <select
                                value={coverImage}
                                onChange={(e) => setCoverImage(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy outline-none focus:border-teal"
                            >
                                {COVER_PRESETS.map((src) => (
                                    <option key={src} value={src}>
                                        {src}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold text-navy">
                                Read Time (mins)
                            </span>
                            <input
                                type="number"
                                min={1}
                                value={readTimeMins}
                                onChange={(e) =>
                                    setReadTimeMins(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>

                        <label className="flex items-end pb-2 text-xs font-semibold text-navy">
                            <span className="inline-flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={isPublished}
                                    onChange={(e) =>
                                        setIsPublished(e.target.checked)
                                    }
                                    className="size-4 accent-teal"
                                />
                                Publish immediately on /blog
                            </span>
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-1 block text-xs font-semibold text-navy">
                            Excerpt *
                        </span>
                        <textarea
                            rows={2}
                            value={excerpt}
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
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover"
                        >
                            <Save className="size-4" />
                            {editingPost ? "Save Post" : "Create Post"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function BlogPostsManager({
    posts,
    onSavePost,
    onTogglePublish,
    onDeletePost,
}: BlogPostsManagerProps) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState<AdminBlogPost | null>(null);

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

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((post) => (
                    <article
                        key={post.id}
                        className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm"
                    >
                        <div>
                            <div className="relative aspect-video bg-ice">
                                <Image
                                    src={post.coverImage}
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
                                        onClick={() => onTogglePublish(post.id)}
                                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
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
                                    By {post.authorName} • {post.readTimeMins}{" "}
                                    min read
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 border-t border-border-clinical px-5 py-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingPost(post);
                                    setModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-border-clinical px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal"
                            >
                                <Edit3 className="size-3.5" />
                                Edit
                            </button>
                            <button
                                type="button"
                                onClick={() => onDeletePost(post.id)}
                                className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                            >
                                <Trash2 className="size-3.5" />
                                Delete
                            </button>
                        </div>
                    </article>
                ))}
            </div>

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
