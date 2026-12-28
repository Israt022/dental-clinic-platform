"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ChevronDown,
    ArrowRight,
    LayoutDashboard,
    LogIn,
    LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
    NAV_LINKS,
    SPECIALTY_GROUPS,
} from "./header.data";
import {
    getPublicDentalServices,
    type CmsDentalService,
} from "@/services/cmsContent";

interface MobileNavigationProps {
    isOpen: boolean;
    authLoading: boolean;
    isAuthenticated: boolean;
    logoutLoading: boolean;
    dashboardRoute: string;
    dashboardLabel: string;
    onClose: () => void;
    onLogout: () => void;
}

export default function MobileNavigation({
    isOpen,
    authLoading,
    isAuthenticated,
    logoutLoading,
    dashboardRoute,
    dashboardLabel,
    onClose,
    onLogout,
}: MobileNavigationProps) {
    const [services, setServices] = useState<CmsDentalService[]>([]);
    const [treatmentsOpen, setTreatmentsOpen] = useState(false);

    useEffect(() => {
        let active = true;

        getPublicDentalServices()
            .then((data) => {
                if (active) setServices(data);
            })
            .catch((error) => {
                console.error("MOBILE NAVIGATION SERVICES ERROR:", error);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.nav
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    aria-label="Mobile navigation"
                    className="overflow-hidden border-t border-border-clinical bg-canvas xl:hidden"
                >
                    <div className="max-h-[calc(100dvh-80px)] space-y-1 overflow-y-auto px-4 py-4">
                        <div>
                            <button
                                type="button"
                                onClick={() =>
                                    setTreatmentsOpen((value) => !value)
                                }
                                aria-expanded={treatmentsOpen}
                                className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice"
                            >
                                Treatments
                                <ChevronDown
                                    className={`h-4 w-4 transition-transform ${treatmentsOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {treatmentsOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <Link
                                            href="/services"
                                            onClick={onClose}
                                            className="ml-3 flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-bold text-teal hover:bg-ice"
                                        >
                                            View All Treatments
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>

                                        {SPECIALTY_GROUPS.map((category) => {
                                            const categoryServices = services.filter(
                                                (service) => service.category === category,
                                            );

                                            if (!categoryServices.length) return null;

                                            return (
                                                <div key={category} className="ml-3 py-2">
                                                    <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-teal">
                                                        {category}
                                                    </p>

                                                    {categoryServices.map((service) => (
                                                        <Link
                                                            key={service.id}
                                                            href={`/services/${encodeURIComponent(
                                                                service.slug,
                                                            )}`}
                                                            onClick={onClose}
                                                            className="flex min-h-9 items-center rounded-lg px-3 text-xs text-navy-muted hover:bg-ice hover:text-teal"
                                                        >
                                                            {service.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            );
                                        })}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={onClose}
                                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice hover:text-teal"
                            >
                                {link.label}
                            </Link>
                        ))}

                        <div className="my-3 border-t border-border-clinical" />

                        {!authLoading &&
                            (isAuthenticated ? (
                                <>
                                    <Link
                                        href={dashboardRoute}
                                        onClick={onClose}
                                        className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice"
                                    >
                                        <LayoutDashboard className="h-4 w-4 text-teal" />
                                        {dashboardLabel}
                                    </Link>

                                    <button
                                        type="button"
                                        disabled={logoutLoading}
                                        onClick={onLogout}
                                        className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-sm font-semibold text-crimson hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        {logoutLoading ? "Signing out..." : "Logout"}
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    onClick={onClose}
                                    className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice"
                                >
                                    <LogIn className="h-4 w-4 text-teal" />
                                    Login
                                </Link>
                            ))}

                        <Link
                            href="/book"
                            onClick={onClose}
                            className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-teal px-4 text-sm font-bold text-white transition-colors hover:bg-teal-hover"
                        >
                            Book Appointment
                        </Link>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}