"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
    Bell,
    ChevronDown,
    Home,
    LogOut,
    Menu,
    Settings,
    UserRound,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

interface DashboardNavbarProps {
    title: string;
    onOpenMobileMenu: () => void;
}

const iconButton =
    "flex size-10 items-center justify-center rounded-xl text-navy-muted transition-colors hover:bg-ice hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";

const ROLE_LABELS: Record<string, string> = {
    Patient: "Patient",
    ClinicAdmin: "Clinic Administrator",
    Dentist: "Dentist",
    Receptionist: "Receptionist",
};
const PROFILE_ROUTES: Record<string, string> = {
    Patient: "/patient/profile",
    Dentist: "/dentist/profile",
    Receptionist: "/receptionist/profile",
    ClinicAdmin: "/admin/profile",
};



export default function DashboardNavbar({
    title,
    onOpenMobileMenu,
}: DashboardNavbarProps) {
    const router = useRouter();
    const pathname = usePathname();

    const profileRoute = pathname.startsWith("/patient")
        ? "/patient/profile"
        : pathname.startsWith("/doctor")
            ? "/doctor/profile"
            : pathname.startsWith("/admin")
                ? "/admin/profile"
                : null;
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [profileOpen, setProfileOpen] = useState(false);
    const [displayName, setDisplayName] = useState("User");
    const [displayRole, setDisplayRole] = useState("Account");
    const [loggingOut, setLoggingOut] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);


    // Load authenticated user information
    useEffect(() => {
        let active = true;

        const loadUserInfo = async () => {
            try {
                let name = "";
                let role = "";

                // Phone OTP user
                const phoneUser = localStorage.getItem("phoneOtpUser");

                if (phoneUser) {
                    const parsedUser = JSON.parse(phoneUser);

                    name =
                        parsedUser.name ||
                        parsedUser.fullName ||
                        parsedUser.full_name ||
                        "";

                    role = parsedUser.role || "";
                }

                // Supabase authenticated user
                const {
                    data: { user },
                } = await supabase.auth.getUser();

                const {
                    data: { session },
                } = await supabase.auth.getSession();

                const phoneAccessToken = localStorage.getItem("phoneOtpAccessToken");
                const accessToken = phoneAccessToken || session?.access_token;

                if (accessToken && (!role || role === "Patient")) {
                    const response = await fetch(
                        `${process.env.NEXT_PUBLIC_API_URL}/patient/profile`,
                        {
                            headers: {
                                Authorization: `Bearer ${accessToken}`,
                            },
                            cache: "no-store",
                        }
                    );

                    if (response.ok) {
                        const result = await response.json();

                        if (result.success) {
                            name = result.data.name || name;
                            setAvatarUrl(result.data.avatar || null);
                        }
                    }
                }

                if (user) {
                    name =
                        user.user_metadata?.full_name ||
                        user.user_metadata?.name ||
                        name ||
                        user.email?.split("@")[0] ||
                        "User";
                }

                // Staff role saved after MFA verification
                const staffRole = localStorage.getItem("staffRole");
                const phoneRole = phoneUser
                    ? JSON.parse(phoneUser).role
                    : "";

                role = staffRole || phoneRole || role;

                if (!active) return;

                setDisplayName(name || "User");
                setDisplayRole(ROLE_LABELS[role] || "Patient Account");

                console.log("Detected user role:", role);

                if (!active) return;

                setDisplayName(name || "User");
                setDisplayRole(ROLE_LABELS[role] || "Patient Account");
            } catch (error) {
                console.error("Failed to load dashboard user:", error);
            }
        };

        loadUserInfo();

        return () => {
            active = false;
        };
    }, []);

    // Close dropdown on outside click or Escape
    useEffect(() => {
        if (!profileOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (!profileRef.current?.contains(event.target as Node)) {
                setProfileOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setProfileOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [profileOpen]);

    // Generate initials dynamically
    const initials = displayName
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");

    // Logout
    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);
        setProfileOpen(false);

        try {
            const phoneAccessToken = localStorage.getItem(
                "phoneOtpAccessToken"
            );

            const {
                data: { session },
            } = await supabase.auth.getSession();

            const accessToken =
                phoneAccessToken || session?.access_token;

            // Notify backend about logout
            if (accessToken) {
                try {
                    await fetch(
                        `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
                        {
                            method: "POST",
                            headers: {
                                Authorization: `Bearer ${accessToken}`,
                            },
                        }
                    );
                } catch (error) {
                    console.error("Backend logout request failed:", error);
                }
            }

            // Clear Supabase session
            await supabase.auth.signOut({ scope: "local" });
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            // Clear custom Phone OTP session
            localStorage.removeItem("phoneOtpAccessToken");
            localStorage.removeItem("phoneOtpUser");

            // Clear staff role
            localStorage.removeItem("staffRole");

            // Notify other components about auth changes
            window.dispatchEvent(
                new Event("patient-auth-changed")
            );

            // Redirect to public homepage
            window.location.assign("/");
        }
    };

    return (
        <header className="sticky top-0 z-50 flex h-[72px] shrink-0 items-center justify-between gap-3 border-b border-border-clinical bg-canvas px-4 shadow-sm sm:px-6 lg:px-8">
            {/* Left section */}
            <div className="flex min-w-0 items-center gap-3">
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
                    <p className="hidden text-xs font-medium tracking-wide text-navy-muted sm:block">
                        SERENE DENTAL CARE
                    </p>

                    <h1 className="truncate text-base font-bold text-navy sm:text-lg">
                        {title}
                    </h1>
                </div>
            </div>

            {/* Right section */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                {/* Notifications */}
                <button
                    type="button"
                    aria-label="Notifications"
                    className={`${iconButton} relative border border-border-clinical`}
                >
                    <Bell className="size-[18px]" aria-hidden />

                    <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-crimson ring-2 ring-canvas" />
                </button>

                {/* Profile dropdown */}
                <div ref={profileRef} className="relative">
                    <button
                        type="button"
                        onClick={() => setProfileOpen((previous) => !previous)}
                        aria-haspopup="menu"
                        aria-expanded={profileOpen}
                        className="flex min-h-11 items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 transition-colors hover:border-border-clinical hover:bg-ice sm:gap-3 sm:px-3"
                    >
                        {/* Avatar */}
                        <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy text-xs font-bold text-white ring-2 ring-teal/20">
                            {avatarUrl ? (
                                <img
                                    src={avatarUrl}
                                    alt="Profile"
                                    className="size-full object-cover"
                                />
                            ) : (
                                initials || "U"
                            )}
                        </span>

                        {/* User information */}
                        <span className="hidden min-w-0 text-left leading-tight sm:block">
                            <span className="block max-w-36 truncate text-sm font-semibold text-navy">
                                {displayName}
                            </span>

                            <span className="block max-w-36 truncate pt-0.5 text-xs text-navy-muted">
                                {displayRole}
                            </span>
                        </span>

                        <ChevronDown
                            className={`hidden size-4 text-navy-muted transition-transform duration-200 sm:block ${profileOpen ? "rotate-180" : ""
                                }`}
                            aria-hidden
                        />
                    </button>

                    {/* Dropdown menu */}
                    {profileOpen && (
                        <div
                            role="menu"
                            className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-border-clinical bg-canvas shadow-xl"
                        >
                            {/* Profile information */}
                            <div className="border-b border-border-clinical bg-ice/60 p-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy text-sm font-bold text-white">
                                        {avatarUrl ? (
                                            <img
                                                src={avatarUrl}
                                                alt="Profile"
                                                className="size-full object-cover"
                                            />
                                        ) : (
                                            initials || "U"
                                        )}
                                    </span>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-navy">
                                            {displayName}
                                        </p>

                                        <p className="mt-1 text-xs text-navy-muted">
                                            {displayRole}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Menu actions */}
                            <div className="p-2">
                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                        setProfileOpen(false);
                                        router.push("/");
                                    }}
                                    className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-navy transition-colors hover:bg-ice"
                                >
                                    <Home className="size-4 text-navy-muted" />
                                    Home
                                </button>
                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                        setProfileOpen(false);

                                        if (profileRoute) {
                                            router.push(profileRoute);
                                        } else {
                                            console.error("Unable to determine profile route:", pathname);
                                        }
                                    }}
                                    className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-navy transition-colors hover:bg-ice"
                                >
                                    <UserRound className="size-4 text-navy-muted" />
                                    My Profile
                                </button>

                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                        setProfileOpen(false);

                                        if (profileRoute) {
                                            router.push(profileRoute);
                                        }
                                    }}
                                    className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-navy transition-colors hover:bg-ice"
                                >
                                    <Settings className="size-4 text-navy-muted" />
                                    Settings
                                </button>


                                <div className="my-2 border-t border-border-clinical" />

                                <button
                                    type="button"
                                    role="menuitem"
                                    disabled={loggingOut}
                                    onClick={handleLogout}
                                    className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-crimson transition-colors hover:bg-crimson/5 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <LogOut className="size-4" />

                                    {loggingOut
                                        ? "Signing out..."
                                        : "Sign out"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
