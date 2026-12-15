"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, LogOut, Menu, Settings, UserRound } from "lucide-react";

interface DashboardNavbarProps {
    title: string;
    onOpenMobileMenu: () => void;
}

const iconButton =
    "flex min-h-11 min-w-11 items-center justify-center rounded-xl text-navy-muted transition-colors hover:bg-ice hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";

export default function DashboardNavbar({ title, onOpenMobileMenu }: DashboardNavbarProps) {
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!profileOpen) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!profileRef.current?.contains(e.target as Node)) setProfileOpen(false);
        };
        const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setProfileOpen(false);
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [profileOpen]);

    return (
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-border-clinical bg-canvas px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2">
                <button
                    type="button"
                    onClick={onOpenMobileMenu}
                    aria-label="Open navigation"
                    aria-controls="dashboard-sidebar"
                    className={`${iconButton} md:hidden`}
                >
                    <Menu className="size-5" aria-hidden />
                </button>
                <div className="min-w-0">
                    <p className="hidden text-xs font-medium text-navy-muted sm:block">Serene Dental Care</p>
                    <p className="truncate text-base font-bold text-navy">{title}</p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                {/* Visual only */}
                <button type="button" aria-label="Notifications" className={`${iconButton} relative`}>
                    <Bell className="size-5" aria-hidden />
                    <span className="absolute right-3 top-3 size-2 rounded-full bg-crimson ring-2 ring-canvas" />
                </button>

                <div ref={profileRef} className="relative">
                    <button
                        type="button"
                        onClick={() => setProfileOpen((v) => !v)}
                        aria-haspopup="menu"
                        aria-expanded={profileOpen}
                        className="flex min-h-11 items-center gap-2 rounded-xl px-1.5 transition-colors hover:bg-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:px-2"
                    >
                        <span className="flex size-9 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                            AU
                        </span>
                        <span className="hidden text-left leading-tight lg:block">
                            <span className="block text-sm font-semibold text-navy">Admin User</span>
                            <span className="block text-xs text-navy-muted">Administrator</span>
                        </span>
                        <ChevronDown
                            className={`hidden size-4 text-navy-muted transition-transform sm:block ${profileOpen ? "rotate-180" : ""}`}
                            aria-hidden
                        />
                    </button>

                    {profileOpen && (
                        <div
                            role="menu"
                            className="absolute right-0 mt-2 w-56 rounded-xl border border-border-clinical bg-canvas p-1 shadow-sm"
                        >
                            {[
                                { label: "My profile", icon: UserRound },
                                { label: "Settings", icon: Settings },
                                { label: "Sign out", icon: LogOut },
                            ].map(({ label, icon: Icon }) => (
                                <button
                                    key={label}
                                    type="button"
                                    role="menuitem"
                                    onClick={() => setProfileOpen(false)}
                                    className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-navy transition-colors hover:bg-ice"
                                >
                                    <Icon className="size-4 text-navy-muted" aria-hidden />
                                    {label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}