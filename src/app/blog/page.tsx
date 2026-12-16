"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    AlertCircle,
    ArrowRight,
    BookOpen,
    Calendar,
    Clock3,
    Search,
    Sparkles,
    UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import { PageHeader } from "@/components/shared/PageHeader";
import type { CmsBlogPost } from "@/services/cmsContent";
import { getPublicBlogPosts } from "@/services/publicContent";

export default function BlogPage() {
    const [posts, setPosts] = useState<CmsBlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [category, setCategory] = useState("All Articles");
    const [search, setSearch] = useState("");

    useEffect(() => {
        let active = true;

        async function loadPosts() {
            try {
                setLoading(true);
                setError("");
                const data = await getPublicBlogPosts();
                if (active) setPosts(data);
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load dental journal articles.",
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        void loadPosts();
        return () => {
            active = false;
        };
    }, []);

    const categories = useMemo(
        () => [
            "All Articles",
            ...Array.from(new Set(posts.map((post) => post.category))),
        ],
        [posts],
    );

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return posts.filter((article) => {
            const matchesCategory =
                category === "All Articles" || article.category === category;
            const matchesSearch =
                !query ||
                `${article.title} ${article.excerpt} ${article.category} ${article.authorName}`
                    .toLowerCase()
                    .includes(query);
            return matchesCategory && matchesSearch;
        });
    }, [posts, category, search]);

    const featuredPost =
        category === "All Articles" && !search.trim() && filtered.length > 0
            ? filtered[0]
            : null;
    const gridPosts = featuredPost ? filtered.slice(1) : filtered;

    return (
        <>
            <PageHeader
                badge="Dental Knowledge Journal"
                title="Clinical Insights & Oral Hygiene Guides"
                description="Doctor-reviewed educational articles on preventive care, 3D diagnostics, orthodontics, and post-procedure recovery."
                breadcrumbs={[{ label: "Blog" }]}
            >
                <div className="relative w-full lg:w-80">
                    <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal"
                        strokeWidth={1.5}
                    />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search articles or topics..."
                        aria-label="Search blog articles"
                        className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas pl-10 pr-4 text-sm text-navy placeholder:text-navy-muted/55 outline-none focus:border-teal"
                    />
                </div>
            </PageHeader>

            <section className="bg-canvas py-10 sm:py-14">
                <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
                    {/* Category Filter Pills */}
                    {categories.length > 1 && (
                        <div className="flex flex-wrap gap-2">
                            {categories.map((item) => {
                                const isActive = category === item;
                                return (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setCategory(item)}
                                        className={`min-h-touch rounded-full px-4 text-xs font-semibold transition ${
                                            isActive
                                                ? "bg-teal text-canvas"
                                                : "border border-border-clinical bg-ice text-navy-muted hover:border-teal/50 hover:text-navy"
                                        }`}
                                    >
                                        {item}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <div className="space-y-6">
                            <div className="h-72 animate-pulse rounded-card border border-border-clinical bg-ice" />
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {[1, 2, 3].map((n) => (
                                    <div
                                        key={n}
                                        className="h-80 animate-pulse rounded-card border border-border-clinical bg-ice"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Error State */}
                    {!loading && error && (
                        <div className="flex items-start gap-3 rounded-card border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                            <div>
                                <p className="font-semibold">
                                    Unable to load blog articles
                                </p>
                                <p className="mt-0.5 text-xs">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && filtered.length === 0 && (
                        <div className="rounded-card border border-border-clinical bg-ice p-12 text-center">
                            <BookOpen className="mx-auto h-9 w-9 text-teal" />
                            <h2 className="mt-3 text-lg font-bold text-navy">
                                No published articles match your filter
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Try another keyword or switch back to All
                                Articles.
                            </p>
                        </div>
                    )}

                    {/* Featured Lead Article */}
                    {!loading && !error && featuredPost && (
                        <motion.article
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-1 overflow-hidden rounded-card border border-border-clinical bg-ice shadow-xs lg:grid-cols-12"
                        >
                            <div className="relative aspect-video lg:col-span-6 lg:aspect-auto lg:min-h-[320px]">
                                <Image
                                    src={featuredPost.coverImageUrl}
                                    alt={featuredPost.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-mint px-3 py-1 font-semibold text-teal ring-1 ring-teal/20">
                                            <Sparkles className="h-3.5 w-3.5" />
                                            Featured Guide
                                        </span>
                                        <span className="font-semibold text-sky">
                                            {featuredPost.category}
                                        </span>
                                    </div>
                                    <h2 className="mt-4 text-2xl font-bold leading-snug text-navy sm:text-3xl">
                                        {featuredPost.title}
                                    </h2>
                                    <p className="mt-3 text-sm leading-relaxed text-navy-muted">
                                        {featuredPost.excerpt}
                                    </p>
                                </div>

                                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-clinical pt-4">
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-navy-muted">
                                        <span className="inline-flex items-center gap-1.5 font-medium text-navy">
                                            <UserRound className="h-3.5 w-3.5 text-teal" />
                                            {featuredPost.authorName}
                                        </span>
                                        <span className="inline-flex items-center gap-1 tabular-nums">
                                            <Clock3 className="h-3.5 w-3.5 text-teal" />
                                            {featuredPost.readTimeMins} min read
                                        </span>
                                    </div>
                                    <Link
                                        href={`/blog/${featuredPost.slug}`}
                                        className="inline-flex min-h-touch items-center gap-1.5 rounded-lg bg-teal px-4 text-xs font-semibold text-canvas transition hover:bg-teal-hover"
                                    >
                                        <span>Read Full Article</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    )}

                    {/* Remaining Articles Grid */}
                    {!loading && !error && gridPosts.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {gridPosts.map((article, idx) => (
                                <motion.article
                                    key={article.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.2,
                                        delay: Math.min(idx * 0.04, 0.2),
                                    }}
                                    className="group flex flex-col justify-between overflow-hidden rounded-card border border-border-clinical bg-canvas transition hover:border-teal/50 hover:shadow-sm"
                                >
                                    <div>
                                        <div className="relative aspect-video overflow-hidden border-b border-border-clinical bg-ice">
                                            <Image
                                                src={article.coverImageUrl}
                                                alt={article.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                            />
                                        </div>
                                        <div className="p-5">
                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="rounded-full bg-mint px-2.5 py-0.5 font-semibold text-teal">
                                                    {article.category}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-navy-muted/75 tabular-nums">
                                                    <Clock3 className="h-3.5 w-3.5 text-teal" />
                                                    {article.readTimeMins} min
                                                </span>
                                            </div>
                                            <h3 className="mt-3 text-lg font-bold leading-snug text-navy group-hover:text-teal">
                                                {article.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy-muted">
                                                {article.excerpt}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-border-clinical px-5 py-3.5 text-xs">
                                        <div className="flex items-center gap-2 text-navy-muted">
                                            <span className="font-semibold text-navy">
                                                {article.authorName}
                                            </span>
                                            {article.publishedAt && (
                                                <span className="inline-flex items-center gap-1 tabular-nums">
                                                    <Calendar className="h-3 w-3 text-teal" />
                                                    {new Date(
                                                        article.publishedAt,
                                                    ).toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            month: "short",
                                                            day: "numeric",
                                                            year: "numeric",
                                                        },
                                                    )}
                                                </span>
                                            )}
                                        </div>
                                        <Link
                                            href={`/blog/${article.slug}`}
                                            className="inline-flex items-center gap-1 font-semibold text-teal hover:text-teal-hover"
                                        >
                                            <span>Read</span>
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
