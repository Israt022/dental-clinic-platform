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
import { AnimatePresence, motion } from "motion/react";
import { CLINIC_BRANCHES, CLINIC_BRAND } from "@/data/clinic";
import { DENTAL_SERVICES } from "@/data/services";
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

export function HeroQuickBook() {
    const router = useRouter();
    const [banners, setBanners] = useState<CmsHeroBanner[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loadingBanners, setLoadingBanners] = useState(true);

    const [selectedService, setSelectedService] = useState(
        DENTAL_SERVICES[0].slug,
    );
    const [selectedBranch, setSelectedBranch] = useState(CLINIC_BRANCHES[0].id);
    const [selectedDate, setSelectedDate] = useState("2026-12-14");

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
                // Keep clean fallback banner if public API is unreachable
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

    function handlePrev() {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }

    function handleNext() {
        setActiveIndex((prev) => (prev + 1) % slides.length);
    }

    function handleQuickSearch(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const params = new URLSearchParams({
            service: selectedService,
            branch: selectedBranch,
            date: selectedDate,
        });
        router.push(`/book?${params.toString()}`);
    }

    return (
        <section className="relative border-b border-border-clinical bg-ice pb-12 pt-8 sm:pb-16 sm:pt-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Ordered Hero Carousel */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
                    >
                        {/* Left Copy */}
                        <div className="space-y-5 lg:col-span-6">
                            <div className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-mint px-3.5 py-1.5 text-xs font-semibold text-teal">
                                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                                <span className="tabular-nums">
                                    {CLINIC_BRAND.demoTrustMetric}
                                </span>
                            </div>

                            {loadingBanners && banners.length === 0 ? (
                                <div className="space-y-3">
                                    <div className="h-10 w-5/6 animate-pulse rounded-lg bg-border-clinical/60" />
                                    <div className="h-16 w-full animate-pulse rounded-lg bg-border-clinical/40" />
                                </div>
                            ) : (
                                <>
                                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                                        {currentSlide.heading}
                                    </h1>
                                    <p className="max-w-xl text-base leading-relaxed text-navy-muted/85">
                                        {currentSlide.description}
                                    </p>
                                </>
                            )}

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Link
                                    href={currentSlide.ctaLink || "/book"}
                                    className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
                                >
                                    <span>{currentSlide.ctaLabel}</span>
                                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                                </Link>
                                <Link
                                    href="/calculator"
                                    className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-canvas px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                                >
                                    <span>Estimate Treatment Cost</span>
                                </Link>
                            </div>
                        </div>

                        {/* Right 16:9 Clinic Hero Image */}
                        <div className="lg:col-span-6">
                            <div className="relative aspect-video w-full overflow-hidden rounded-card border border-border-clinical bg-canvas shadow-sm">
                                <Image
                                    src={currentSlide.imageUrl}
                                    alt={currentSlide.heading}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                                {slides.length > 1 && (
                                    <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-navy/80 px-2.5 py-1.5 backdrop-blur-sm">
                                        <button
                                            type="button"
                                            onClick={handlePrev}
                                            aria-label="Previous hero banner"
                                            className="rounded-full p-1 text-canvas hover:bg-white/15"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                        </button>
                                        <div className="flex items-center gap-1.5">
                                            {slides.map((slide, idx) => (
                                                <button
                                                    key={slide.id}
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveIndex(idx)
                                                    }
                                                    aria-label={`Show banner ${idx + 1}`}
                                                    className={`h-2 rounded-full transition-all ${
                                                        idx === safeIndex
                                                            ? "w-5 bg-teal"
                                                            : "w-2 bg-canvas/50"
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleNext}
                                            aria-label="Next hero banner"
                                            className="rounded-full p-1 text-canvas hover:bg-white/15"
                                        >
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Floating Quick Slot Finder Bar (PDF P01 Sec 03) */}
                <form
                    onSubmit={handleQuickSearch}
                    className="mt-8 rounded-card border border-border-clinical bg-canvas p-4 shadow-sm sm:mt-10 sm:p-5"
                >
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-navy">
                            Quick Slot Finder
                        </span>
                        <span className="text-xs text-navy-muted/70">
                            10-min sanitization buffer included
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                                onChange={(e) =>
                                    setSelectedService(e.target.value)
                                }
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal"
                            >
                                {DENTAL_SERVICES.map((service) => (
                                    <option
                                        key={service.id}
                                        value={service.slug}
                                    >
                                        {service.name}
                                    </option>
                                ))}
                            </select>
                        </label>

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
                                onChange={(e) =>
                                    setSelectedBranch(e.target.value)
                                }
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal"
                            >
                                {CLINIC_BRANCHES.map((branch) => (
                                    <option key={branch.id} value={branch.id}>
                                        {branch.name}
                                    </option>
                                ))}
                            </select>
                        </label>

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
                                value={selectedDate}
                                onChange={(e) =>
                                    setSelectedDate(e.target.value)
                                }
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy outline-none focus:border-teal tabular-nums"
                            />
                        </label>

                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
                            >
                                <span>See Available Times</span>
                                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}
