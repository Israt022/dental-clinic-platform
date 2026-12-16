"use client";

import { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import BlogPostsManager, {
    type AdminBlogPost,
} from "@/components/dashboard/admin/cms/content/BlogPostsManager";
import ContentStats from "@/components/dashboard/admin/cms/content/ContentStats";
import FaqManager, {
    type AdminFaqItem,
} from "@/components/dashboard/admin/cms/content/FaqManager";
import HeroBannerManager, {
    type AdminHeroBanner,
} from "@/components/dashboard/admin/cms/content/HeroBannerManager";
import { BLOG_ARTICLES } from "@/data/blog";
import { DENTAL_SERVICES } from "@/data/services";

const ARTICLE_IMAGES: Record<string, string> = {
    "how-3d-cbct-improves-implant-safety": "/images/blog/cbct-scan.jpg",
    "clear-aligners-vs-ceramic-braces": "/images/blog/aligners-vs-braces.jpg",
    "post-root-canal-care-checklist": "/images/blog/post-op-care.jpg",
};

const INITIAL_POSTS: AdminBlogPost[] = BLOG_ARTICLES.map((art, idx) => ({
    id: art.id,
    title: art.title,
    slug: art.slug,
    category: art.category,
    authorName: art.authorName,
    excerpt: art.excerpt,
    content: art.content.join("\n\n"),
    coverImage: ARTICLE_IMAGES[art.slug] ?? "/images/blog/cbct-scan.jpg",
    readTimeMins: art.readTimeMins,
    isPublished: idx < 2,
    publishedLabel: art.publishedLabel,
}));

const INITIAL_BANNERS: AdminHeroBanner[] = [
    {
        id: "hero-primary",
        heading: "Calm, Precision Dental Care Built Around Your Schedule",
        description:
            "Explore transparent treatment pricing, inspect standardized Before & After smile cases, and reserve chair time slots with our specialists.",
        imageUrl: "/images/hero/clinic-hero.jpg",
        ctaLabel: "Book Appointment",
        ctaLink: "/book",
        isActive: true,
    },
];

const INITIAL_FAQS: AdminFaqItem[] = DENTAL_SERVICES.flatMap((srv) =>
    srv.faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
        category: srv.category,
    })),
).map((item, idx) => ({
    id: `faq-${idx + 1}`,
    question: item.question,
    answer: item.answer,
    category: item.category,
    displayOrder: idx + 1,
    isActive: true,
}));

type ContentTab = "blog" | "hero" | "faqs";

export default function AdminContentCmsPage() {
    const [activeTab, setActiveTab] = useState<ContentTab>("blog");
    const [posts, setPosts] = useState<AdminBlogPost[]>(INITIAL_POSTS);
    const [banners, setBanners] = useState<AdminHeroBanner[]>(INITIAL_BANNERS);
    const [faqs, setFaqs] = useState<AdminFaqItem[]>(INITIAL_FAQS);
    const [notice, setNotice] = useState("");

    const stats = useMemo(
        () => ({
            publishedPosts: posts.filter((p) => p.isPublished).length,
            draftPosts: posts.filter((p) => !p.isPublished).length,
            activeBanners: banners.filter((b) => b.isActive).length,
            activeFaqs: faqs.filter((f) => f.isActive).length,
        }),
        [posts, banners, faqs],
    );

    const handleSavePost = (saved: AdminBlogPost) => {
        setPosts((prev) =>
            prev.some((p) => p.id === saved.id)
                ? prev.map((p) => (p.id === saved.id ? saved : p))
                : [saved, ...prev],
        );
        setNotice(`Saved blog post "${saved.title}" in mock state.`);
    };

    const handleTogglePublish = (id: string) => {
        setPosts((prev) =>
            prev.map((p) =>
                p.id === id ? { ...p, isPublished: !p.isPublished } : p,
            ),
        );
    };

    const handleDeletePost = (id: string) => {
        if (!window.confirm("Delete this blog post from mock state?")) return;
        setPosts((prev) => prev.filter((p) => p.id !== id));
        setNotice("Removed blog post from mock state.");
    };

    const handleSaveBanner = (saved: AdminHeroBanner) => {
        setBanners((prev) =>
            prev.some((b) => b.id === saved.id)
                ? prev.map((b) => (b.id === saved.id ? saved : b))
                : [saved, ...prev],
        );
        setNotice(`Saved hero banner "${saved.heading}" in mock state.`);
    };

    const handleToggleBanner = (id: string) => {
        setBanners((prev) =>
            prev.map((b) =>
                b.id === id ? { ...b, isActive: !b.isActive } : b,
            ),
        );
    };

    const handleDeleteBanner = (id: string) => {
        if (!window.confirm("Delete this hero banner from mock state?")) return;
        setBanners((prev) => prev.filter((b) => b.id !== id));
        setNotice("Removed hero banner from mock state.");
    };

    const handleSaveFaq = (saved: AdminFaqItem) => {
        setFaqs((prev) =>
            prev.some((f) => f.id === saved.id)
                ? prev.map((f) => (f.id === saved.id ? saved : f))
                : [...prev, saved],
        );
        setNotice(`Saved FAQ "${saved.question}" in mock state.`);
    };

    const handleToggleFaq = (id: string) => {
        setFaqs((prev) =>
            prev.map((f) =>
                f.id === id ? { ...f, isActive: !f.isActive } : f,
            ),
        );
    };

    const handleDeleteFaq = (id: string) => {
        if (!window.confirm("Delete this FAQ from mock state?")) return;
        setFaqs((prev) => prev.filter((f) => f.id !== id));
        setNotice("Removed FAQ from mock state.");
    };

    return (
        <div className="space-y-7">
            {/* Page Header */}
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <FileText className="size-5" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-navy">
                        Blog &amp; Website Content
                    </h1>
                    <p className="mt-0.5 text-sm text-navy-muted">
                        Manage dental journal articles, homepage hero banners,
                        and clinical FAQs (Static UI Demo).
                    </p>
                </div>
            </div>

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

            {activeTab === "blog" && (
                <BlogPostsManager
                    posts={posts}
                    onSavePost={handleSavePost}
                    onTogglePublish={handleTogglePublish}
                    onDeletePost={handleDeletePost}
                />
            )}

            {activeTab === "hero" && (
                <HeroBannerManager
                    banners={banners}
                    onSaveBanner={handleSaveBanner}
                    onToggleBanner={handleToggleBanner}
                    onDeleteBanner={handleDeleteBanner}
                />
            )}

            {activeTab === "faqs" && (
                <FaqManager
                    faqs={faqs}
                    onSaveFaq={handleSaveFaq}
                    onToggleFaq={handleToggleFaq}
                    onDeleteFaq={handleDeleteFaq}
                />
            )}
        </div>
    );
}
