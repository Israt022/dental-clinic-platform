"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
    CalendarCheck,
    LogOut,
    UserRound,
} from "lucide-react";

import { NAV_LINKS } from "./header.data";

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
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border-clinical bg-canvas px-4 py-4 lg:hidden"
                >
                    <nav aria-label="Mobile Navigation" className="space-y-1">
                        <Link
                            href="/services"
                            onClick={onClose}
                            className="flex min-h-touch items-center justify-between rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice"
                        >
                            <span>All Treatments</span>
                            <span className="text-xs text-teal">Directory</span>
                        </Link>

                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={onClose}
                                className="flex min-h-touch items-center rounded-lg px-3 text-sm font-medium text-navy-muted hover:bg-ice hover:text-teal"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {!authLoading && (
                        <div className="mt-4 flex flex-col gap-2 border-t border-border-clinical pt-4">
                            {isAuthenticated ? (
                                <>
                                    <Link
                                        href={dashboardRoute}
                                        onClick={onClose}
                                        className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-ice px-4 text-sm font-semibold text-teal"
                                    >
                                        <UserRound className="h-4 w-4" />
                                        {dashboardLabel}
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={onLogout}
                                        disabled={logoutLoading}
                                        className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical px-4 text-sm font-medium text-navy hover:bg-ice disabled:opacity-60"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        {logoutLoading ? "Logging out..." : "Logout"}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={onClose}
                                        className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-sm font-medium text-navy"
                                    >
                                        <UserRound className="h-4 w-4" />
                                        Patient Login
                                    </Link>

                                    <Link
                                        href="/register"
                                        onClick={onClose}
                                        className="inline-flex min-h-touch items-center justify-center rounded-lg border border-teal px-4 text-sm font-semibold text-teal"
                                    >
                                        Create Account
                                    </Link>
                                </>
                            )}

                            <Link
                                href="/book"
                                onClick={onClose}
                                className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas hover:bg-teal-hover"
                            >
                                <CalendarCheck className="h-4 w-4" />
                                Book Appointment
                            </Link>
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}