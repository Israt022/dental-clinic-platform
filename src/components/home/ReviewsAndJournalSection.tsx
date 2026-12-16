"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, BookOpen, Clock, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DEMO_PATIENT_REVIEWS } from "@/data/clinic";
import type { CmsBlogPost } from "@/services/cmsContent";
import { getPublicBlogPosts } from "@/services/publicContent";

export function ReviewsAndJournalSection() {
    const [posts, setPosts] = useState<CmsBlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadPosts() {
            try {
                setLoading(true);
                setError("");
                const data = await getPublicBlogPosts();
                if (active) setPosts(data.slice(0, 3));
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load latest journal articles.",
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

    return (
        <section className="border-t border-border-clinical bg-ice py-14 sm:py-16">
            <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
                {/* Part 1: Demo Patient Reviews (3-Col) */}
                <div>
                    <SectionHeading
                        eyebrow="Demo Patient Feedback"
                        title="Patient Experience Highlights (Demo Data)"
                        description="Sample feedback cards illustrating treatment-tagged patient experiences."
                    />

                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {DEMO_PATIENT_REVIEWS.map((review) => (
                            <article
                                key={review.id}
                                className="flex flex-col justify-between rounded-card border border-border-clinical bg-canvas p-5"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber tabular-nums">
                                            <Star
                                                className="h-3.5 w-3.5 fill-amber text-amber"
                                                strokeWidth={1.5}
                                            />
                                            {review.demoRating}.0 (Demo)
                                        </span>
                                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                                            {review.serviceTag}
                                        </span>
                                    </div>
                                    <p className="mt-3 text-sm leading-relaxed text-navy-muted">
                                        &ldquo;{review.comment}&rdquo;
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center justify-between border-t border-border-clinical pt-3 text-xs text-navy-muted/75">
                                    <span className="font-semibold text-navy">
                                        {review.authorAlias}
                                    </span>
                                    <span>{review.dateLabel}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Part 2: Latest Oral Health Journal (Dynamic from CMS) */}
                <div>
                    <SectionHeading
                        eyebrow="Dental Journal"
                        title="Doctor-Reviewed Oral Hygiene & Care Guides"
                        description="Published clinical articles managed through our Dental CMS."
                        action={
                            <Link
                                href="/blog"
                                className="inline-flex min-h-touch items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover"
                            >
                                <span>Read All Articles</span>
                                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                            </Link>
                        }
                    />

                    {loading ? (
                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                            {[1, 2, 3].map((n) => (
                                <div
                                    key={n}
                                    className="h-80 animate-pulse rounded-card border border-border-clinical bg-canvas"
                                />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="mt-8 flex items-center gap-2 rounded-card border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>{error}</span>
                        </div>
                    ) : posts.length === 0 ? (
                        <div className="mt-8 rounded-card border border-border-clinical bg-canvas p-8 text-center">
                            <BookOpen className="mx-auto h-8 w-8 text-teal" />
                            <p className="mt-2 text-sm font-semibold text-navy">
                                No published articles yet
                            </p>
                        </div>
                    ) : (
                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                            {posts.map((article) => (
                                <article
                                    key={article.id}
                                    className="flex flex-col justify-between overflow-hidden rounded-card border border-border-clinical bg-canvas transition hover:border-teal/40"
                                >
                                    <div className="relative aspect-video w-full overflow-hidden border-b border-border-clinical bg-mint/60">
                                        <Image
                                            src={article.coverImageUrl}
                                            alt={article.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover"
                                        />
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-5">
                                        <div>
                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="font-semibold text-sky">
                                                    {article.category}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-navy-muted/70 tabular-nums">
                                                    <Clock
                                                        className="h-3.5 w-3.5"
                                                        strokeWidth={1.5}
                                                    />
                                                    {article.readTimeMins} min
                                                    read
                                                </span>
                                            </div>
                                            <h3 className="mt-2 text-base font-bold text-navy">
                                                {article.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-navy-muted/80">
                                                {article.excerpt}
                                            </p>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between border-t border-border-clinical pt-3 text-xs">
                                            <span className="font-medium text-navy-muted">
                                                {article.authorName}
                                            </span>
                                            <Link
                                                href={`/blog/${article.slug}`}
                                                className="font-semibold text-teal hover:text-teal-hover"
                                            >
                                                Read Guide →
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
