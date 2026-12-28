
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    ArrowRight,
    Calendar,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Sparkles,
    Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CLINIC_BRAND } from "@/data/clinic";
import type {
    BookingBranch,
    BookingService,
} from "@/services/appointments";
import {
    getBookingBranches,
    getBookingServices,
} from "@/services/appointments";
import type { CmsHeroBanner } from "@/services/cmsContent";
import { getPublicHeroBanners } from "@/services/publicContent";

const FALLBACK_BANNER = {
    id: "fallback-hero",
    heading: "Calm, Precision Dental Care Built Around Your Schedule",
    description:
        "Explore transparent treatment pricing, inspect standardized Before & After smile cases, and reserve chair time slots with our specialists—all in one clinical platform.",
    imageUrl: "/images/hero/clinic-hero.jpg",
    ctaLabel: "Book Appointment",
    ctaLink: "/book",
};

const AUTOPLAY_INTERVAL = 5000;

export function HeroQuickBook() {
    const router = useRouter();
    const shouldReduceMotion = useReducedMotion();

    const [banners, setBanners] = useState<CmsHeroBanner[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loadingBanners, setLoadingBanners] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    const [services, setServices] = useState<BookingService[]>([]);
    const [branches, setBranches] = useState<BookingBranch[]>([]);
    const [loadingBookingData, setLoadingBookingData] = useState(true);
    const [bookingDataError, setBookingDataError] = useState("");

    const [selectedService, setSelectedService] = useState("");
    const [selectedBranch, setSelectedBranch] = useState("");
    const [selectedDate, setSelectedDate] = useState("");

    useEffect(() => {
        setSelectedDate(
            new Date().toLocaleDateString("en-CA", {
                timeZone: "Asia/Dhaka",
            }),
        );
    }, []);

    // Load active booking services and branches from the existing APIs.
    useEffect(() => {
        let active = true;

        async function loadBookingData() {
            setLoadingBookingData(true);
            setBookingDataError("");

            const [serviceResult, branchResult] = await Promise.allSettled([
                getBookingServices(),
                getBookingBranches(),
            ]);

            if (!active) return;

            if (serviceResult.status === "fulfilled") {
                const data = serviceResult.value;

                setServices(data);
                setSelectedService((current) =>
                    data.some((service) => service.slug === current)
                        ? current
                        : data[0]?.slug ?? "",
                );
            }

            if (branchResult.status === "fulfilled") {
                const data = branchResult.value;

                setBranches(data);
                setSelectedBranch((current) =>
                    data.some((branch) => branch.id === current)
                        ? current
                        : data[0]?.id ?? "",
                );
            }

            if (
                serviceResult.status === "rejected" ||
                branchResult.status === "rejected"
            ) {
                const error =
                    serviceResult.status === "rejected"
                        ? serviceResult.reason
                        : branchResult.status === "rejected"
                            ? branchResult.reason
                            : null;

                setBookingDataError(
                    error instanceof Error
                        ? error.message
                        : "Unable to load booking options. Please try again.",
                );
            }

            setLoadingBookingData(false);
        }

        void loadBookingData();

        return () => {
            active = false;
        };
    }, []);

    // Load active CMS hero banners.
    useEffect(() => {
        let active = true;

        async function loadBanners() {
            try {
                setLoadingBanners(true);

                const data = await getPublicHeroBanners();

                if (active) {
                    setBanners(data);
                    setActiveIndex(0);
                }
            } catch {
                // Keep the local fallback banner if the API is unavailable.
            } finally {
                if (active) setLoadingBanners(false);
            }
        }

        void loadBanners();

        return () => {
            active = false;
        };
    }, []);

    const slides = banners.length > 0 ? banners : [FALLBACK_BANNER];
    const safeIndex = activeIndex % slides.length;
    const currentSlide = slides[safeIndex] ?? FALLBACK_BANNER;

    useEffect(() => {
        if (
            slides.length <= 1 ||
            isHovered ||
            shouldReduceMotion ||
            loadingBanners
        ) {
            return;
        }

        const interval = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
        }, AUTOPLAY_INTERVAL);

        return () => window.clearInterval(interval);
    }, [slides.length, isHovered, shouldReduceMotion, loadingBanners]);

    function handlePrev() {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }

    function handleNext() {
        setActiveIndex((prev) => (prev + 1) % slides.length);
    }

    function handleQuickSearch(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!selectedService || !selectedBranch || !selectedDate) return;

        const params = new URLSearchParams({
            service: selectedService,
            branch: selectedBranch,
            date: selectedDate,
        });

        router.push(`/book?${params.toString()}`);
    }

    const pad = (n: number) => String(n).padStart(2, "0");

    const bookingOptionsUnavailable =
        !loadingBookingData && (services.length === 0 || branches.length === 0);

    return (
        <section className="relative bg-ice pb-12 sm:pb-16">
            {/* Hero banner */}
            <div className="border-b border-border-clinical bg-canvas pb-20 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-16">
                <div
                    className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                        {/* Hero content */}
                        <div className="order-2 lg:order-1 lg:col-span-5">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentSlide.id}
                                    initial={
                                        shouldReduceMotion
                                            ? false
                                            : { opacity: 0, y: 8 }
                                    }
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={
                                        shouldReduceMotion
                                            ? undefined
                                            : { opacity: 0, y: -8 }
                                    }
                                    transition={{
                                        duration: shouldReduceMotion ? 0 : 0.2,
                                    }}
                                >
                                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-teal">
                                        <span
                                            aria-hidden
                                            className="h-px w-8 bg-teal"
                                        />
                                        <Sparkles
                                            className="h-3.5 w-3.5"
                                            strokeWidth={1.5}
                                        />
                                        <span className="tabular-nums">
                                            {CLINIC_BRAND.demoTrustMetric}
                                        </span>
                                    </div>

                                    {loadingBanners && banners.length === 0 ? (
                                        <div className="mt-6 space-y-3">
                                            <div className="h-10 w-5/6 animate-pulse rounded-lg bg-border-clinical/60" />
                                            <div className="h-10 w-2/3 animate-pulse rounded-lg bg-border-clinical/60" />
                                            <div className="h-16 w-full animate-pulse rounded-lg bg-border-clinical/40" />
                                        </div>
                                    ) : (
                                        <>
                                            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl xl:text-6xl">
                                                {currentSlide.heading}
                                            </h1>

                                            <p className="mt-5 max-w-lg text-base leading-relaxed text-navy-muted/85 sm:text-lg">
                                                {currentSlide.description}
                                            </p>
                                        </>
                                    )}

                                    <div className="mt-8 flex flex-wrap items-center gap-3">
                                        <Link
                                            href={currentSlide.ctaLink || "/book"}
                                            className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                                        >
                                            <span>{currentSlide.ctaLabel}</span>
                                            <ArrowRight
                                                className="h-4 w-4"
                                                strokeWidth={1.5}
                                            />
                                        </Link>

                                        <Link
                                            href="/calculator"
                                            className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-canvas px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                                        >
                                            Estimate Treatment Cost
                                        </Link>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Live booking data counts */}
                            <dl className="mt-10 flex gap-8 border-t border-border-clinical pt-6">
                                <div>
                                    <dt className="text-xs font-medium uppercase tracking-wider text-navy-muted/70">
                                        Treatments
                                    </dt>
                                    <dd className="mt-1 text-2xl font-bold tabular-nums text-navy">
                                        {loadingBookingData ? (
                                            <span className="inline-block h-7 w-8 animate-pulse rounded bg-border-clinical" />
                                        ) : (
                                            services.length
                                        )}
                                    </dd>
                                </div>

                                <div>
                                    <dt className="text-xs font-medium uppercase tracking-wider text-navy-muted/70">
                                        Branches
                                    </dt>
                                    <dd className="mt-1 text-2xl font-bold tabular-nums text-navy">
                                        {loadingBookingData ? (
                                            <span className="inline-block h-7 w-8 animate-pulse rounded bg-border-clinical" />
                                        ) : (
                                            branches.length
                                        )}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        {/* Hero image and carousel */}
                        <div className="order-1 lg:order-2 lg:col-span-7">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card border border-border-clinical bg-ice sm:aspect-[16/10] lg:aspect-[4/3.4]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentSlide.id}
                                        initial={
                                            shouldReduceMotion
                                                ? false
                                                : { opacity: 0 }
                                        }
                                        animate={{ opacity: 1 }}
                                        exit={
                                            shouldReduceMotion
                                                ? undefined
                                                : { opacity: 0 }
                                        }
                                        transition={{
                                            duration: shouldReduceMotion ? 0 : 0.2,
                                        }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src={currentSlide.imageUrl}
                                            alt={currentSlide.heading}
                                            fill
                                            priority={safeIndex === 0}
                                            sizes="(max-width: 1024px) 100vw, 58vw"
                                            className="object-cover"
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {slides.length > 1 && (
                                <div className="mt-3 flex items-center justify-between gap-4">
                                    <div className="flex items-center">
                                        {slides.map((slide, idx) => (
                                            <button
                                                key={slide.id}
                                                type="button"
                                                onClick={() => setActiveIndex(idx)}
                                                aria-label={`Show banner ${idx + 1}`}
                                                aria-current={
                                                    idx === safeIndex ? "true" : undefined
                                                }
                                                className="group flex min-h-touch items-center px-1"
                                            >
                                                <span
                                                    className={`block h-1 rounded-full transition-all duration-200 ${idx === safeIndex
                                                            ? "w-10 bg-teal"
                                                            : "w-6 bg-border-clinical group-hover:bg-navy-muted/40"
                                                        }`}
                                                />
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-semibold tabular-nums text-navy-muted">
                                            {pad(safeIndex + 1)}
                                            <span className="text-navy-muted/50">
                                                {" "}
                                                / {pad(slides.length)}
                                            </span>
                                        </span>

                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={handlePrev}
                                                aria-label="Previous hero banner"
                                                className="flex min-h-touch min-w-touch items-center justify-center rounded-lg border border-border-clinical bg-canvas text-navy transition-colors hover:border-teal hover:text-teal"
                                            >
                                                <ChevronLeft
                                                    className="h-4 w-4"
                                                    strokeWidth={1.5}
                                                />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleNext}
                                                aria-label="Next hero banner"
                                                className="flex min-h-touch min-w-touch items-center justify-center rounded-lg border border-border-clinical bg-canvas text-navy transition-colors hover:border-teal hover:text-teal"
                                            >
                                                <ChevronRight
                                                    className="h-4 w-4"
                                                    strokeWidth={1.5}
                                                />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Dynamic Quick Slot Finder */}
            <div className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:-mt-14 sm:px-6 lg:px-8">
                <form
                    onSubmit={handleQuickSearch}
                    className="rounded-card border border-border-clinical bg-canvas p-4 shadow-sm sm:p-5"
                >
                    <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-navy">
                            Quick Slot Finder
                        </span>

                        <span className="text-xs text-navy-muted/70">
                            10-min sanitization buffer included
                        </span>
                    </div>

                    {bookingDataError && (
                        <p
                            role="alert"
                            className="mb-3 rounded-lg border border-crimson/20 bg-crimson/5 p-3 text-xs text-crimson"
                        >
                            {bookingDataError}
                        </p>
                    )}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Treatment */}
                        <label className="block">
                            <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                                <Stethoscope
                                    className="h-3.5 w-3.5 text-teal"
                                    strokeWidth={1.5}
                                />
                                Pick Treatment
                            </span>

                            <select
                                value={selectedService}
                                onChange={(e) => setSelectedService(e.target.value)}
                                disabled={loadingBookingData || services.length === 0}
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loadingBookingData ? (
                                    <option value="">Loading treatments...</option>
                                ) : services.length === 0 ? (
                                    <option value="">No treatments available</option>
                                ) : (
                                    services.map((service) => (
                                        <option
                                            key={service.id}
                                            value={service.slug}
                                        >
                                            {service.name}
                                        </option>
                                    ))
                                )}
                            </select>
                        </label>

                        {/* Branch */}
                        <label className="block">
                            <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                                <MapPin
                                    className="h-3.5 w-3.5 text-teal"
                                    strokeWidth={1.5}
                                />
                                Pick Branch
                            </span>

                            <select
                                value={selectedBranch}
                                onChange={(e) => setSelectedBranch(e.target.value)}
                                disabled={loadingBookingData || branches.length === 0}
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loadingBookingData ? (
                                    <option value="">Loading branches...</option>
                                ) : branches.length === 0 ? (
                                    <option value="">No branches available</option>
                                ) : (
                                    branches.map((branch) => (
                                        <option
                                            key={branch.id}
                                            value={branch.id}
                                        >
                                            {branch.name}
                                        </option>
                                    ))
                                )}
                            </select>
                        </label>

                        {/* Date */}
                        <label className="block">
                            <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy-muted">
                                <Calendar
                                    className="h-3.5 w-3.5 text-teal"
                                    strokeWidth={1.5}
                                />
                                Pick Date
                            </span>

                            <input
                                type="date"
                                min={selectedDate || undefined}
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal tabular-nums"
                            />
                        </label>

                        {/* Submit */}
                        <div className="flex items-end">
                            <button
                                type="submit"
                                disabled={
                                    loadingBookingData ||
                                    bookingOptionsUnavailable ||
                                    !selectedService ||
                                    !selectedBranch ||
                                    !selectedDate
                                }
                                className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <span>See Available Times</span>
                                <ArrowRight
                                    className="h-4 w-4"
                                    strokeWidth={1.5}
                                />
                            </button>
                        </div>
                    </div>

                    {!loadingBookingData && bookingOptionsUnavailable && (
                        <p className="mt-3 text-xs text-navy-muted">
                            Booking options are currently unavailable. Please try again later.
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
