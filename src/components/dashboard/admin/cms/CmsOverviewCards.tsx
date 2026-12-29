import Link from "next/link";
import {
    ArrowRight,
    ClipboardCheck,
    FileText,
    MessageSquareQuote,
    ShoppingBag,
    Sparkles,
    Stethoscope,
    Wallet,
} from "lucide-react";

const cmsSections = [
    {
        title: "Services & Pricing",
        description:
            "Manage dental treatments, chair durations, 10-min sanitization buffers, deposit rules, and Cost Calculator pricing variables.",
        href: "/admin/cms/services",
        icon: Wallet,
        badge: "P29 • S1",
    },
    {
        title: "Doctor Management",
        description:
            "Manage clinical profiles, clinic branch assignments, default shift rules, and public visibility for existing Dentist accounts.",
        href: "/admin/cms/doctors",
        icon: Stethoscope,
        badge: "P29 • S2",
    },
    {
        title: "Case Moderation",
        description:
            "Review submitted Before & After smile cases, verify patient consent IDs and alignment, and approve or reject publication.",
        href: "/admin/cms/cases",
        icon: ClipboardCheck,
        badge: "P29 • S3",
    },
    {
        title: "Blog & Website Content",
        description:
            "Create and manage dental journal articles, homepage hero banners, and clinical FAQ entries.",
        href: "/admin/cms/content",
        icon: FileText,
        badge: "P29 • S4",
    },
    {
        title: "Patient Reviews",
        description:
            "Moderate verified patient reviews submitted from completed appointments before publishing to the Homepage.",
        href: "/admin/cms/reviews",
        icon: MessageSquareQuote,
        badge: "CMS • Reviews",
    },
    {
        title: "Shop Products",
        description:
            "Manage oral-care products, pricing, stock status, and visibility for the public /shop catalog.",
        href: "/admin/cms/products",
        icon: ShoppingBag,
        badge: "CMS • Shop",
    },
    {
        title: "Care Journey & Hygiene",
        description:
            "Manage the Homepage animated patient care timeline steps and clinical hygiene standards.",
        href: "/admin/cms/care-journey",
        icon: Sparkles,
        badge: "CMS • Journey",
    },
] as const;

export default function CmsOverviewCards() {
    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {cmsSections.map((section) => {
                const Icon = section.icon;

                return (
                    <Link
                        key={section.href}
                        href={section.href}
                        className="group flex flex-col justify-between rounded-2xl border border-border-clinical bg-white p-6 shadow-sm transition hover:border-teal/50 hover:shadow-md"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex size-11 items-center justify-center rounded-xl bg-mint text-teal">
                                    <Icon className="size-5" />
                                </div>
                                <span className="rounded-full bg-ice px-3 py-1 text-xs font-semibold text-navy-muted">
                                    {section.badge}
                                </span>
                            </div>

                            <h2 className="mt-4 text-lg font-bold text-navy group-hover:text-teal">
                                {section.title}
                            </h2>
                            <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                                {section.description}
                            </p>
                        </div>

                        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                            <span>Open {section.title}</span>
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
