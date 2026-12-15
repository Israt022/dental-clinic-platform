
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  ChevronDown,
  LogOut,
  Menu,
  ShieldPlus,
  UserRound,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { supabase } from "@/lib/supabase";
import { CLINIC_BRAND } from "@/data/clinic";
import { DENTAL_SERVICES } from "@/data/services";
import type { ServiceCategory } from "@/types/clinic";
import ClinicLogo from "@/components/layout/ClinicLogo";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Doctors", href: "/doctors" },
  { label: "Smile Gallery", href: "/cases" },
  { label: "Cost Calculator", href: "/calculator" },
  { label: "Blog", href: "/blog" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
] as const;

const SPECIALTY_GROUPS: ServiceCategory[] = [
  "Preventive",
  "Cosmetic",
  "Orthodontics",
  "Implants",
  "Endodontics",
  "Pediatric",
  "Emergency",
];

export function StickyHeader() {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [staffRole, setStaffRole] = useState("");

  const pathname = usePathname();


  const isDashboardRoute =
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    ["/admin", "/dentist", "/receptionist"].some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    );

  if (isDashboardRoute) return null;

  useEffect(() => {
    let mounted = true;

    const hasPhoneOtpSession = () => {
      return Boolean(
        localStorage.getItem("phoneOtpAccessToken") &&
        localStorage.getItem("phoneOtpUser")
      );
    };

    const syncAuthState = async () => {
      const { data } = await supabase.auth.getSession();

      if (!mounted) return;

      setIsAuthenticated(
        Boolean(data.session?.user) || hasPhoneOtpSession()
      );

      setStaffRole(localStorage.getItem("staffRole") || "");
      setAuthLoading(false);
    };
    // console.log({
    //   token: !!localStorage.getItem("phoneOtpAccessToken"),
    //   user: !!localStorage.getItem("phoneOtpUser"),
    // });
    syncAuthState();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      setIsAuthenticated(
        Boolean(session?.user) ||
        Boolean(
          localStorage.getItem("phoneOtpAccessToken") &&
          localStorage.getItem("phoneOtpUser")
        )
      );

      setAuthLoading(false);
    });

    // Keep header updated when localStorage changes in another tab.
    const handleStorageChange = () => {
      if (!mounted) return;

      setIsAuthenticated(
        Boolean(localStorage.getItem("phoneOtpAccessToken") &&
          localStorage.getItem("phoneOtpUser"))
      );

      setStaffRole(localStorage.getItem("staffRole") || "");
      setAuthLoading(false);
    };
    window.addEventListener("storage", handleStorageChange);

    window.addEventListener(
      "patient-auth-changed",
      handleStorageChange
    );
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

  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      const phoneOtpToken = localStorage.getItem("phoneOtpAccessToken");
      const { data } = await supabase.auth.getSession();

      const accessToken = phoneOtpToken || data.session?.access_token;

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
          console.error("Backend logout failed:", result.message);
          setLogoutLoading(false);
          return;
        }
      }

      // Clear Supabase session from the browser.
      if (data.session) {
        const { error } = await supabase.auth.signOut();

        if (error) {
          console.error("Supabase logout failed:", error.message);
        }
      }

      // Clear custom Phone OTP session.
      localStorage.removeItem("phoneOtpAccessToken");
      localStorage.removeItem("phoneOtpUser");

      window.dispatchEvent(new Event("patient-auth-changed"));

      setIsAuthenticated(false);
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
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {/* Treatments */}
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

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {!authLoading &&
            (isAuthenticated ? (
              <>
                {staffRole ? (
                  <Link
                    href={
                      staffRole === "ClinicAdmin"
                        ? "/admin"
                        : staffRole === "Dentist"
                          ? "/dentist"
                          : "/receptionist"
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ice px-2.5 py-2 text-[13px] font-semibold text-teal transition-colors hover:bg-mint"
                  >
                    <ShieldPlus className="h-4 w-4" />
                    {staffRole === "ClinicAdmin"
                      ? "Admin Dashboard"
                      : staffRole === "Dentist"
                        ? "Dentist Dashboard"
                        : "Receptionist Dashboard"}
                  </Link>
                ) : (
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-ice px-2.5 py-2 text-[13px] font-medium text-navy">
                    <UserRound className="h-4 w-4 text-teal" />
                    Patient Account
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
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

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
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
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-touch items-center justify-between rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice"
              >
                <span>All Treatments</span>
                <span className="text-xs text-teal">Directory</span>
              </Link>

              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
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
                    <div className="flex min-h-touch items-center gap-2 rounded-lg bg-ice px-4 text-sm font-medium text-navy">
                      <UserRound className="h-4 w-4 text-teal" />
                      Patient Account
                    </div>

                    <button
                      type="button"
                      onClick={handleLogout}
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
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-sm font-medium text-navy"
                    >
                      <UserRound className="h-4 w-4" />
                      Patient Login
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex min-h-touch items-center justify-center rounded-lg border border-teal px-4 text-sm font-semibold text-teal"
                    >
                      Create Account
                    </Link>
                  </>
                )}

                <Link
                  href="/book"
                  onClick={() => setMobileMenuOpen(false)}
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
    </header>
  );
}
