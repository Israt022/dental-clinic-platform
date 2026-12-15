"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { DENTAL_SERVICES } from "@/data/services";
import {
    NAV_LINKS,
    SPECIALTY_GROUPS,
} from "./header.data";

export default function DesktopNavigation() {
    const [megaMenuOpen, setMegaMenuOpen] = useState(false);

    return (
        <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 lg:flex"
        >
            <div
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
            >
                <button
                    type="button"
                    onClick={() => setMegaMenuOpen((prev) => !prev)}
                    aria-expanded={megaMenuOpen}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
                >
                    Treatments

                    <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${megaMenuOpen ? "rotate-180 text-teal" : ""
                            }`}
                        strokeWidth={1.5}
                    />
                </button>

                <AnimatePresence>
                    {megaMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 top-full w-[540px] pt-2"
                        >
                            <div className="rounded-card border border-border-clinical bg-canvas p-5 shadow-lg">
                                <div className="mb-3 flex items-center justify-between border-b border-border-clinical pb-2.5">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-navy-muted/70">
                                        Treatments by Specialty
                                    </span>

                                    <Link
                                        href="/services"
                                        onClick={() => setMegaMenuOpen(false)}
                                        className="text-xs font-semibold text-teal hover:text-teal-hover"
                                    >
                                        View All Services →
                                    </Link>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    {SPECIALTY_GROUPS.map((category) => {
                                        const items = DENTAL_SERVICES.filter(
                                            (service) => service.category === category
                                        );

                                        if (items.length === 0) return null;

                                        return (
                                            <div key={category} className="space-y-1">
                                                <p className="text-xs font-semibold text-navy">
                                                    {category}
                                                </p>

                                                {items.map((service) => (
                                                    <Link
                                                        key={service.id}
                                                        href={`/services/${service.slug}`}
                                                        onClick={() => setMegaMenuOpen(false)}
                                                        className="block rounded-lg px-2 py-1.5 text-sm text-navy-muted transition-colors hover:bg-mint hover:text-teal"
                                                    >
                                                        <span className="block font-medium">
                                                            {service.name}
                                                        </span>

                                                        <span className="text-xs text-navy-muted/70 tabular-nums">
                                                            From ${service.basePrice} •{" "}
                                                            {service.durationMins} min
                                                        </span>
                                                    </Link>
                                                ))}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {NAV_LINKS.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-lg px-2.5 py-2 text-[13px] font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    );
}