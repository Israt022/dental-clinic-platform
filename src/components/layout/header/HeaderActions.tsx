"use client";

import Link from "next/link";
import {
    CalendarCheck,
    LogOut,
    ShieldPlus,
    UserRound,
} from "lucide-react";

interface HeaderActionsProps {
    isAuthenticated: boolean;
    authLoading: boolean;
    logoutLoading: boolean;
    dashboardRoute: string;
    dashboardLabel: string;
    onLogout: () => void;
}

export default function HeaderActions({
    isAuthenticated,
    authLoading,
    logoutLoading,
    dashboardRoute,
    dashboardLabel,
    onLogout,
}: HeaderActionsProps) {
    return (
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
            {!authLoading &&
                (isAuthenticated ? (
                    <>
                        <Link
                            href={dashboardRoute}
                            className="flex min-h-touch items-center gap-2 rounded-lg bg-ice px-4 text-sm font-semibold text-teal"
                        >
                            <ShieldPlus className="h-4 w-4" />
                            {dashboardLabel}
                        </Link>

                        <button
                            type="button"
                            onClick={onLogout}
                            disabled={logoutLoading}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical px-3 py-2 text-[13px] font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <LogOut className="h-4 w-4" />
                            {logoutLoading ? "Logging out..." : "Logout"}
                        </button>
                    </>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical bg-ice px-3 py-2 text-[13px] font-medium text-navy transition-colors hover:bg-mint hover:text-teal"
                        >
                            <UserRound className="h-4 w-4" strokeWidth={1.5} />
                            Patient Login
                        </Link>

                        <Link
                            href="/register"
                            className="inline-flex items-center rounded-lg border border-teal px-3 py-2 text-[13px] font-semibold text-teal transition-colors hover:bg-mint"
                        >
                            Create Account
                        </Link>
                    </>
                ))}

            <Link
                href="/book"
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal px-3.5 py-2.5 text-[13px] font-semibold text-canvas transition-colors hover:bg-teal-hover"
            >
                <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
                Book Appointment
            </Link>
        </div>
    );
}