"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, FileText, RefreshCw } from "lucide-react";
import BlogPostsManager, {
    type BlogPostFormPayload,
} from "@/components/dashboard/admin/cms/content/BlogPostsManager";
import ContentStats from "@/components/dashboard/admin/cms/content/ContentStats";
import FaqManager, {
    type FaqFormPayload,
} from "@/components/dashboard/admin/cms/content/FaqManager";
import HeroBannerManager, {
    type HeroBannerFormPayload,
} from "@/components/dashboard/admin/cms/content/HeroBannerManager";
import {
    createCmsBlogPost,
    createCmsFaq,
    createCmsHeroBanner,
    deleteCmsBlogPost,
    deleteCmsFaq,
    deleteCmsHeroBanner,
    getCmsBlogPosts,
    getCmsFaqs,
    getCmsHeroBanners,
    toggleCmsBlogPublish,
    updateCmsBlogPost,
    updateCmsFaq,
    updateCmsHeroBanner,
    type CmsBlogPost,
    type CmsFaqItem,
    type CmsHeroBanner,
} from "@/services/cmsContent";

type ContentTab = "blog" | "hero" | "faqs";

export default function AdminContentCmsPage() {
    const [activeTab, setActiveTab] = useState<ContentTab>("blog");
    const [posts, setPosts] = useState<CmsBlogPost[]>([]);
    const [banners, setBanners] = useState<CmsHeroBanner[]>([]);
    const [faqs, setFaqs] = useState<CmsFaqItem[]>([]);

    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const fetchAllContent = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const [blogData, heroData, faqData] = await Promise.all([
                getCmsBlogPosts(),
                getCmsHeroBanners(),
                getCmsFaqs(),
            ]);
            setPosts(blogData);
            setBanners(heroData);
            setFaqs(faqData);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load CMS content.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchAllContent();
    }, [fetchAllContent]);

    const stats = useMemo(
        () => ({
            publishedPosts: posts.filter((p) => p.isPublished).length,
            draftPosts: posts.filter((p) => !p.isPublished).length,
            activeBanners: banners.filter((b) => b.isActive).length,
            activeFaqs: faqs.filter((f) => f.isActive).length,
        }),
        [posts, banners, faqs],
    );

    // Blog Handlers
    const handleSavePost = async (
        payload: BlogPostFormPayload,
        editingId?: string,
    ) => {
        setError("");
        setNotice("");
        if (editingId) {
            const res = await updateCmsBlogPost(editingId, payload);
            setPosts((prev) =>
                prev.map((p) => (p.id === editingId ? res.data : p)),
            );
            setNotice(res.message || "Blog post updated successfully.");
        } else {
            const res = await createCmsBlogPost(payload);
            setPosts((prev) => [res.data, ...prev]);
            setNotice(res.message || "Blog post created successfully.");
        }
    };

    const handleTogglePublish = async (post: CmsBlogPost) => {
        try {
            setBusyId(post.id);
            setError("");
            setNotice("");
            const res = await toggleCmsBlogPublish(post.id, !post.isPublished);
            setPosts((prev) =>
                prev.map((p) => (p.id === post.id ? res.data : p)),
            );
            setNotice(res.message || "Publish status updated.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update publish status.",
            );
        } finally {
            setBusyId(null);
        }
    };

    const handleDeletePost = async (post: CmsBlogPost) => {
        if (!window.confirm(`Delete blog post "${post.title}"?`)) return;
        try {
            setBusyId(post.id);
            setError("");
            setNotice("");
            const res = await deleteCmsBlogPost(post.id);
            setPosts((prev) => prev.filter((p) => p.id !== post.id));
            setNotice(res.message || "Blog post deleted.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to delete blog post.",
            );
        } finally {
            setBusyId(null);
        }
    };

    // Hero Banner Handlers
    const handleSaveBanner = async (
        payload: HeroBannerFormPayload,
        editingId?: string,
    ) => {
        setError("");
        setNotice("");
        if (editingId) {
            const res = await updateCmsHeroBanner(editingId, payload);
            setBanners((prev) =>
                prev.map((b) => (b.id === editingId ? res.data : b)),
            );
            setNotice(res.message || "Hero banner updated successfully.");
        } else {
            const res = await createCmsHeroBanner(payload);
            setBanners((prev) => [...prev, res.data]);
            setNotice(res.message || "Hero banner created successfully.");
        }
    };

    const handleToggleBanner = async (banner: CmsHeroBanner) => {
        try {
            setBusyId(banner.id);
            setError("");
            setNotice("");
            const res = await updateCmsHeroBanner(banner.id, {
                isActive: !banner.isActive,
            });
            setBanners((prev) =>
                prev.map((b) => (b.id === banner.id ? res.data : b)),
            );
            setNotice(res.message || "Hero banner status updated.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update hero banner status.",
            );
        } finally {
            setBusyId(null);
        }
    };

    const handleDeleteBanner = async (banner: CmsHeroBanner) => {
        if (!window.confirm(`Delete hero banner "${banner.heading}"?`)) return;
        try {
            setBusyId(banner.id);
            setError("");
            setNotice("");
            const res = await deleteCmsHeroBanner(banner.id);
            setBanners((prev) => prev.filter((b) => b.id !== banner.id));
            setNotice(res.message || "Hero banner deleted.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to delete hero banner.",
            );
        } finally {
            setBusyId(null);
        }
    };

    // FAQ Handlers
    const handleSaveFaq = async (
        payload: FaqFormPayload,
        editingId?: string,
    ) => {
        setError("");
        setNotice("");
        if (editingId) {
            const res = await updateCmsFaq(editingId, payload);
            setFaqs((prev) =>
                prev.map((f) => (f.id === editingId ? res.data : f)),
            );
            setNotice(res.message || "FAQ updated successfully.");
        } else {
            const res = await createCmsFaq(payload);
            setFaqs((prev) => [...prev, res.data]);
            setNotice(res.message || "FAQ created successfully.");
        }
    };

    const handleToggleFaq = async (faq: CmsFaqItem) => {
        try {
            setBusyId(faq.id);
            setError("");
            setNotice("");
            const res = await updateCmsFaq(faq.id, {
                isActive: !faq.isActive,
            });
            setFaqs((prev) =>
                prev.map((f) => (f.id === faq.id ? res.data : f)),
            );
            setNotice(res.message || "FAQ status updated.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update FAQ status.",
            );
        } finally {
            setBusyId(null);
        }
    };

    const handleDeleteFaq = async (faq: CmsFaqItem) => {
        if (!window.confirm(`Delete FAQ "${faq.question}"?`)) return;
        try {
            setBusyId(faq.id);
            setError("");
            setNotice("");
            const res = await deleteCmsFaq(faq.id);
            setFaqs((prev) => prev.filter((f) => f.id !== faq.id));
            setNotice(res.message || "FAQ deleted.");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete FAQ.",
            );
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="space-y-7">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <FileText className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Blog &amp; Website Content
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Manage dental journal articles, homepage hero
                            banners, and clinical FAQs.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => void fetchAllContent()}
                    disabled={loading}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-clinical bg-white px-4 text-sm font-semibold text-navy transition hover:bg-ice disabled:opacity-50"
                >
                    <RefreshCw
                        className={`size-4 ${loading ? "animate-spin" : ""}`}
                    />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {notice && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <p>{notice}</p>
                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        className="font-semibold"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Stats */}
            <ContentStats
                publishedPosts={stats.publishedPosts}
                draftPosts={stats.draftPosts}
                activeBanners={stats.activeBanners}
                activeFaqs={stats.activeFaqs}
            />

            {/* Content Area Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-border-clinical pb-3">
                {(
                    [
                        { id: "blog", label: "Blog & Journal Posts" },
                        { id: "hero", label: "Homepage Hero Banners" },
                        { id: "faqs", label: "Clinical FAQs" },
                    ] as const
                ).map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`h-10 rounded-xl px-4 text-xs font-semibold transition ${
                            activeTab === tab.id
                                ? "bg-teal text-white"
                                : "border border-border-clinical bg-white text-navy-muted hover:text-navy"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="rounded-2xl border border-border-clinical bg-white py-16 text-center">
                    <RefreshCw className="mx-auto size-7 animate-spin text-teal" />
                    <p className="mt-3 text-sm text-navy-muted">
                        Loading CMS content...
                    </p>
                </div>
            ) : (
                <>
                    {activeTab === "blog" && (
                        <BlogPostsManager
                            posts={posts}
                            busyId={busyId}
                            onSavePost={handleSavePost}
                            onTogglePublish={handleTogglePublish}
                            onDeletePost={handleDeletePost}
                        />
                    )}

                    {activeTab === "hero" && (
                        <HeroBannerManager
                            banners={banners}
                            busyId={busyId}
                            onSaveBanner={handleSaveBanner}
                            onToggleBanner={handleToggleBanner}
                            onDeleteBanner={handleDeleteBanner}
                        />
                    )}

                    {activeTab === "faqs" && (
                        <FaqManager
                            faqs={faqs}
                            busyId={busyId}
                            onSaveFaq={handleSaveFaq}
                            onToggleFaq={handleToggleFaq}
                            onDeleteFaq={handleDeleteFaq}
                        />
                    )}
                </>
            )}
        </div>
    );
}
