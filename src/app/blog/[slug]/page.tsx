"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    AlertCircle,
    ArrowLeft,
    BookOpen,
    Calendar,
    ChevronRight,
    Clock3,
    UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import type { CmsBlogPost } from "@/services/cmsContent";
import { getPublicBlogPosts } from "@/services/publicContent";

export default function BlogArticleDetailPage() {
    const params = useParams<{ slug: string }>();
    const slug = params?.slug;

    const [article, setArticle] = useState<CmsBlogPost | null>(null);
    const [related, setRelated] = useState<CmsBlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadArticle() {
            try {
                setLoading(true);
                setError("");
                const posts = await getPublicBlogPosts();
                if (!active) return;

                const found = posts.find((p) => p.slug === slug) ?? null;
                setArticle(found);
                setRelated(
                    posts.filter((p) => p.slug !== slug).slice(0, 2),
                );
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load article.",
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        if (slug) {
            void loadArticle();
        }
        return () => {
            active = false;
        };
    }, [slug]);

    if (loading) {
        return (
            <section className="bg-ice py-14">
                <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="h-8 w-48 animate-pulse rounded bg-border-clinical/60" />
                    <div className="h-12 w-3/4 animate-pulse rounded bg-border-clinical/60" />
                    <div className="aspect-video w-full animate-pulse rounded-card bg-border-clinical/40" />
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="bg-ice py-16">
                <div className="mx-auto max-w-2xl px-4">
                    <div className="flex items-start gap-3 rounded-card border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                        <div>
                            <p className="font-semibold">
                                Unable to load article
                            </p>
                            <p className="mt-1 text-xs">{error}</p>
                            <Link
                                href="/blog"
                                className="mt-4 inline-flex items-center gap-1.5 font-semibold underline"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Blog
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (!article) {
        return (
            <section className="bg-ice py-20">
                <div className="mx-auto max-w-xl px-4 text-center">
                    <BookOpen className="mx-auto h-10 w-10 text-teal" />
                    <h1 className="mt-4 text-2xl font-bold text-navy">
                        Article Not Found or Unpublished
                    </h1>
                    <p className="mt-2 text-sm text-navy-muted">
                        This article may have been unpublished or moved. Browse
                        our latest clinical dental guides instead.
                    </p>
                    <Link
                        href="/blog"
                        className="mt-6 inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-canvas hover:bg-teal-hover"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dental Journal
                    </Link>
                </div>
            </section>
        );
    }

    const paragraphs = article.content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    return (
        <>
            <section className="border-b border-border-clinical bg-ice py-8 sm:py-12">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-navy-muted/75"
                    >
                        <Link href="/" className="hover:text-teal">
                            Home
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5" />
                        <Link href="/blog" className="hover:text-teal">
                            Blog
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5" />
                        <span className="font-medium text-navy">
                            {article.title}
                        </span>
                    </nav>

                    <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal ring-1 ring-teal/20">
                        {article.category}
                    </span>

                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                        {article.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-navy-muted">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                            <UserRound className="h-4 w-4 text-teal" />
                            {article.authorName}
                        </span>
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Clock3 className="h-4 w-4 text-teal" />
                            {article.readTimeMins} min read
                        </span>
                        {article.publishedAt && (
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                                <Calendar className="h-4 w-4 text-teal" />
                                {new Date(
                                    article.publishedAt,
                                ).toLocaleDateString("en-US", {
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                })}
                            </span>
                        )}
                    </div>
                </div>
            </section>

            <motion.article
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="bg-canvas py-10 sm:py-14"
            >
                <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
                    <div className="relative aspect-video overflow-hidden rounded-card border border-border-clinical bg-ice">
                        <Image
                            src={article.coverImageUrl}
                            alt={article.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 896px"
                            className="object-cover"
                        />
                    </div>

                    <p className="rounded-card border-l-4 border-teal bg-ice p-5 text-base font-medium leading-relaxed text-navy">
                        {article.excerpt}
                    </p>

                    <div className="space-y-5 text-base leading-relaxed text-navy-muted">
                        {paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-clinical pt-6">
                        <Link
                            href="/blog"
                            className="inline-flex min-h-touch items-center gap-2 text-sm font-semibold text-teal hover:text-teal-hover"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>Back to All Articles</span>
                        </Link>
                        <Link
                            href="/book"
                            className="inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-5 text-sm font-semibold text-canvas hover:bg-teal-hover"
                        >
                            Book a Consultation
                        </Link>
                    </div>

                    {related.length > 0 && (
                        <div className="border-t border-border-clinical pt-10">
                            <h2 className="text-xl font-bold text-navy">
                                More from the Dental Journal
                            </h2>
                            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {related.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/blog/${item.slug}`}
                                        className="rounded-card border border-border-clinical bg-ice p-5 transition hover:border-teal/50"
                                    >
                                        <span className="text-xs font-semibold text-sky">
                                            {item.category}
                                        </span>
                                        <h3 className="mt-1.5 text-base font-bold text-navy">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1.5 line-clamp-2 text-xs text-navy-muted">
                                            {item.excerpt}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </motion.article>
        </>
    );
}
