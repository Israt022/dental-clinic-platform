"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import DashboardSidebar, { isActivePath } from "./DashboardSidebar";
import DashboardNavbar from "./DashboardNavbar";
import DashboardContent from "./DashboardContent";
import { adminMenu } from "./navigation/admin-menu";
import { patientMenu } from "./navigation/patient-menu";
import { dentistMenu } from "./navigation/dentist-menu";
import { receptionistMenu } from "./navigation/receptionist-menu";
import { NavItem } from "./navigation/types";
import { supabase } from "@/lib/supabase";

interface DashboardLayoutProps {
    children: ReactNode;
    /** Defaults to the Admin menu for now; role-based selection comes later. */
    menu?: NavItem[];
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [menu, setMenu] = useState<NavItem[]>([]);
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Brief: ≥1280px desktop = expanded; 768–1279px tablet = collapsed by default.
    useEffect(() => {
        setCollapsed(!window.matchMedia("(min-width: 1280px)").matches);
    }, []);
    useEffect(() => {
        const loadMenu = async () => {
            try {
                const {
                    data: { session },
                } = await supabase.auth.getSession();

                if (!session?.access_token) {
                    setMenu([]);
                    return;
                }

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
                    {
                        headers: {
                            Authorization: `Bearer ${session.access_token}`,
                        },
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    setMenu([]);
                    return;
                }

                switch (result.data.user.role) {
                    case "Patient":
                        setMenu(patientMenu);
                        break;
                    case "Dentist":
                        setMenu(dentistMenu);
                        break;
                    case "Receptionist":
                        setMenu(receptionistMenu);
                        break;
                    case "ClinicAdmin":
                        setMenu(adminMenu);
                        break;
                    default:
                        setMenu([]);
                }
            } catch (error) {
                console.error("SIDEBAR ROLE ERROR:", error);
                setMenu([]);
            }
        };

        loadMenu();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(() => {
            loadMenu();
        });

        return () => subscription.unsubscribe();
    }, []);

    // Lock page scroll while the mobile drawer is open; Escape closes it.
    useEffect(() => {
        if (!mobileOpen) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
        document.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            document.removeEventListener("keydown", onKey);
        };
    }, [mobileOpen]);

    const closeMobile = useCallback(() => setMobileOpen(false), []);
    const title = menu.find((item) => isActivePath(pathname, item.href))?.label ?? "Overview";

    return (
        <div className="min-h-dvh overflow-x-hidden bg-ice">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-teal focus:px-4 focus:py-2 focus:text-white"
            >
                Skip to content
            </a>

            <DashboardSidebar
                items={menu}
                collapsed={collapsed}
                mobileOpen={mobileOpen}
                onToggleCollapsed={() => setCollapsed((v) => !v)}
                onCloseMobile={closeMobile}
            />

            {/* Backdrop (mobile only) */}
            <div
                aria-hidden
                onClick={closeMobile}
                className={[
                    "fixed inset-0 z-30 bg-navy/40 transition-opacity duration-200 md:hidden",
                    mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
                ].join(" ")}
            />

            <div
                className={[
                    "flex h-dvh min-w-0 flex-col overflow-hidden transition-[padding] duration-200 ease-out motion-reduce:transition-none",
                    collapsed ? "md:pl-[72px]" : "md:pl-64",
                ].join(" ")}
            >
                <DashboardNavbar
                    title={title}
                    onOpenMobileMenu={() => setMobileOpen(true)}
                />

                <div className="min-h-0 flex-1 overflow-y-auto">
                    <DashboardContent>{children}</DashboardContent>
                </div>
            </div>
        </div>
    );
}