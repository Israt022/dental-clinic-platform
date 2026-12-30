"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import {
    NAV_LINKS,
    SPECIALTY_GROUPS,
} from "./header.data";

import {
    getPublicDentalServices,
    type CmsDentalService,
} from "@/services/cmsContent";

export default function DesktopNavigation() {
    const pathname = usePathname();

    const [services, setServices] = useState<CmsDentalService[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const isTreatmentsActive =
        pathname === "/services" || pathname.startsWith("/services/");

    useEffect(() => {
        let active = true;

        getPublicDentalServices()
            .then((data) => {
                if (active) setServices(data);
            })
            .catch((error) => {
                console.error("NAVIGATION SERVICES ERROR:", error);
            });

        return () => {
            active = false;
        };
    }, []);

    const groupedServices = useMemo(
        () =>
            SPECIALTY_GROUPS.map((category) => ({
                category,
                services: services.filter(
                    (service) => service.category === category,
                ),
            })).filter((group) => group.services.length > 0),
        [services],
    );

    const linkClass =
        "inline-flex h-10 items-center justify-center whitespace-nowrap text-[13px] font-semibold leading-none text-navy-muted transition-colors hover:text-teal";

    const isLinkActive = (href: string) =>
        pathname === href ||
        (href !== "/" && pathname.startsWith(`${href}/`));

    return (
        <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex"
        >
            <div
                className="relative"
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-current={isTreatmentsActive ? "page" : undefined}
                    onClick={() => setIsOpen((value) => !value)}
                    className={`${linkClass} gap-1.5 ${isTreatmentsActive || isOpen ? "text-teal" : ""
                        }`}
                >
                    Treatments

                    <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                    />
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.16 }}
                            className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3"
                        >
                            <div className="rounded-xl border border-border-clinical bg-canvas p-5 shadow-xl">
                                <div className="mb-4 flex items-center justify-between border-b border-border-clinical pb-3">
                                    <div>
                                        <p className="text-sm font-bold text-navy">
                                            Explore Treatments
                                        </p>
                                        <p className="mt-1 text-xs text-navy-muted">
                                            Browse our available dental procedures.
                                        </p>
                                    </div>

                                    <Link
                                        href="/services"
                                        onClick={() => setIsOpen(false)}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal hover:text-teal-hover"
                                    >
                                        All Treatments
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>

                                {groupedServices.length > 0 ? (
                                    <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                                        {groupedServices.map((group) => (
                                            <div key={group.category}>
                                                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-teal">
                                                    {group.category}
                                                </p>

                                                <div className="space-y-1">
                                                    {group.services.map((service) => {
                                                        const href = `/services/${encodeURIComponent(service.slug)}`;
                                                        const isActive = pathname === href;

                                                        return (
                                                            <Link
                                                                key={service.id}
                                                                href={href}
                                                                onClick={() => setIsOpen(false)}
                                                                aria-current={isActive ? "page" : undefined}
                                                                className={`block rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${isActive
                                                                    ? "bg-ice text-teal"
                                                                    : "text-navy-muted hover:bg-ice hover:text-teal"
                                                                    }`}
                                                            >
                                                                {service.name}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="py-5 text-center text-sm text-navy-muted">
                                        No treatments currently available.
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`${linkClass} ${active ? "text-teal" : ""
                            }`}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
}