"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    AlertCircle,
    ArrowRight,
    BookOpen,
    Clock,
    Star,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import type {
    CmsBlogPost,
} from "@/services/cmsContent";
import {
    getPublicPatientReviews,
    type PublicPatientReview,
} from "@/services/publicContent";
import { getPublicBlogPosts } from "@/services/publicContent";

export function ReviewsAndJournalSection() {
    const [reviews, setReviews] = useState<PublicPatientReview[]>([]);
    const [posts, setPosts] = useState<CmsBlogPost[]>([]);

    const [reviewsLoading, setReviewsLoading] = useState(true);
    const [postsLoading, setPostsLoading] = useState(true);

    const [reviewsError, setReviewsError] = useState("");
    const [postsError, setPostsError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadReviews() {
            try {
                setReviewsLoading(true);
                setReviewsError("");

                const data = await getPublicPatientReviews();

                if (active) setReviews(data.slice(0, 3));
            } catch (err) {
                if (active) {
                    setReviewsError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load patient reviews.",
                    );
                }
            } finally {
                if (active) setReviewsLoading(false);
            }
        }

        async function loadPosts() {
            try {
                setPostsLoading(true);
                setPostsError("");

                const data = await getPublicBlogPosts();

                if (active) setPosts(data.slice(0, 3));
            } catch (err) {
                if (active) {
                    setPostsError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load latest journal articles.",
                    );
                }
            } finally {
                if (active) setPostsLoading(false);
            }
        }

        void loadReviews();
        void loadPosts();

        return () => {
            active = false;
        };
    }, []);

    return (
        <section className="border-t border-border-clinical bg-ice py-14 sm:py-16">
            <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
                {/* Patient Reviews */}
                <div>
                    <SectionHeading
                        eyebrow="Patient Feedback"
                        title="What Our Patients Say"
                        description="Experiences shared by patients after their dental care."
                    />

                    {reviewsLoading ? (
                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-48 animate-pulse rounded-card border border-border-clinical bg-canvas"
                                />
                            ))}
                        </div>
                    ) : reviewsError ? (
                        <div className="mt-8 flex items-center gap-2 rounded-card border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>{reviewsError}</span>
                        </div>
                    ) : reviews.length === 0 ? (
                        <div className="mt-8 rounded-card border border-border-clinical bg-canvas p-8 text-center">
                            <Star className="mx-auto h-8 w-8 text-teal" />
                            <p className="mt-2 text-sm font-semibold text-navy">
                                Patient reviews will appear here
                            </p>
                            <p className="mt-1 text-xs text-navy-muted">
                                No approved patient reviews are available yet.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                            {reviews.map((review) => (
                                <article
                                    key={review.id}
                                    className="flex flex-col justify-between rounded-card border border-border-clinical bg-canvas p-5"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-1 text-amber">
                                                {Array.from(
                                                    { length: 5 },
                                                    (_, index) => (
                                                        <Star
                                                            key={index}
                                                            className={`h-3.5 w-3.5 ${index < review.rating
                                                                    ? "fill-amber text-amber"
                                                                    : "text-border-clinical"
                                                                }`}
                                                            strokeWidth={1.5}
                                                        />
                                                    ),
                                                )}
                                            </div>

                                            {review.serviceTag && (
                                                <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                                                    {review.serviceTag}
                                                </span>
                                            )}
                                        </div>

                                        <p className="mt-3 text-sm leading-relaxed text-navy-muted">
                                            &ldquo;{review.comment}&rdquo;
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-border-clinical pt-3 text-xs text-navy-muted/75">
                                        <div className="flex items-center gap-2.5">
                                            {review.patientAvatar ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={review.patientAvatar}
                                                    alt={review.patientName}
                                                    className="size-8 rounded-full border border-border-clinical object-cover"
                                                />
                                            ) : (
                                                <span className="flex size-8 items-center justify-center rounded-full bg-mint text-[11px] font-bold text-teal">
                                                    {review.patientName
                                                        .trim()
                                                        .split(/\s+/)
                                                        .slice(0, 2)
                                                        .map((p) => p[0]?.toUpperCase() ?? "")
                                                        .join("") || "P"}
                                                </span>
                                            )}
                                            <span className="font-semibold text-navy">
                                                {review.patientName}
                                            </span>
                                        </div>
                                        <span>
                                            {new Date(review.createdAt).toLocaleDateString(
                                                "en-GB",
                                                {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                },
                                            )}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>

                {/* Latest Oral Health Journal */}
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

                    {postsLoading ? (
                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-80 animate-pulse rounded-card border border-border-clinical bg-canvas"
                                />
                            ))}
                        </div>
                    ) : postsError ? (
                        <div className="mt-8 flex items-center gap-2 rounded-card border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>{postsError}</span>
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
                                                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                                                    {article.readTimeMins} min read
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