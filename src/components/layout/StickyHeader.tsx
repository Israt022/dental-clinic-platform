"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { supabase } from "@/lib/supabase";
import ClinicLogo from "@/components/layout/ClinicLogo";

import DesktopNavigation from "./header/DesktopNavigation";
import MobileNavigation from "./header/MobileNavigation";
import HeaderActions from "./header/HeaderActions";

import {
  DASHBOARD_LABELS,
  DASHBOARD_ROUTES,
} from "./header/header.data";

export function StickyHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [staffRole, setStaffRole] = useState("");

  const pathname = usePathname();

  // Patient role is the fallback for patient sessions.
  const dashboardRoute =
    DASHBOARD_ROUTES[staffRole] || DASHBOARD_ROUTES.Patient;

  const dashboardLabel =
    DASHBOARD_LABELS[staffRole] || DASHBOARD_LABELS.Patient;

  const isDashboardRoute = [
    "/patient",
    "/doctor",
    "/admin",
  ].some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    let mounted = true;

    const hasPhoneOtpSession = () =>
      Boolean(
        localStorage.getItem("phoneOtpAccessToken") &&
        localStorage.getItem("phoneOtpUser")
      );

    const syncAuthState = async () => {
      const { data } = await supabase.auth.getSession();

      if (!mounted) return;

      setIsAuthenticated(
        Boolean(data.session?.user) || hasPhoneOtpSession()
      );

      setStaffRole(localStorage.getItem("staffRole") || "");
      setAuthLoading(false);
    };

    syncAuthState();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      setIsAuthenticated(
        Boolean(session?.user) || hasPhoneOtpSession()
      );

      setStaffRole(localStorage.getItem("staffRole") || "");
      setAuthLoading(false);
    });

    const handleStorageChange = () => {
      if (!mounted) return;

      syncAuthState();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("patient-auth-changed", handleStorageChange);

    return () => {
      mounted = false;
      subscription.unsubscribe();

      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(
        "patient-auth-changed",
        handleStorageChange
      );
    };
  }, []);

  if (isDashboardRoute) return null;

  // Logout logic stays inside StickyHeader.
  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      const phoneOtpToken = localStorage.getItem(
        "phoneOtpAccessToken"
      );

      const { data } = await supabase.auth.getSession();

      const accessToken =
        phoneOtpToken || data.session?.access_token;

      if (accessToken) {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          console.error(
            "Backend logout failed:",
            result.message
          );

          setLogoutLoading(false);
          return;
        }
      }

      if (data.session) {
        const { error } = await supabase.auth.signOut();

        if (error) {
          console.error(
            "Supabase logout failed:",
            error.message
          );
        }
      }

      // Clear custom Phone OTP session.
      localStorage.removeItem("phoneOtpAccessToken");
      localStorage.removeItem("phoneOtpUser");

      // Clear staff role used by the navbar.
      localStorage.removeItem("staffRole");

      window.dispatchEvent(new Event("patient-auth-changed"));

      setIsAuthenticated(false);
      setStaffRole("");
      setMobileMenuOpen(false);

      window.location.assign("/");
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutLoading(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-clinical bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-header max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <ClinicLogo />

        {/* Desktop Navigation */}
        <DesktopNavigation />

        {/* Desktop Actions */}
        <HeaderActions
          isAuthenticated={isAuthenticated}
          authLoading={authLoading}
          logoutLoading={logoutLoading}
          dashboardRoute={dashboardRoute}
          dashboardLabel={dashboardLabel}
          onLogout={handleLogout}
        />

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="inline-flex min-h-touch min-w-touch items-center justify-center rounded-lg border border-border-clinical bg-canvas text-navy lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        authLoading={authLoading}
        isAuthenticated={isAuthenticated}
        logoutLoading={logoutLoading}
        dashboardRoute={dashboardRoute}
        dashboardLabel={dashboardLabel}
        onClose={() => setMobileMenuOpen(false)}
        onLogout={handleLogout}
      />
    </header>
  );
}