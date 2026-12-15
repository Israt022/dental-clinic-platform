"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  ShieldPlus,
  Siren,
} from "lucide-react";
import { CLINIC_BRANCHES, CLINIC_BRAND } from "@/data/clinic";
import { usePathname } from "next/navigation";

export function ClinicFooter() {
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackSent, setCallbackSent] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const primaryBranch = CLINIC_BRANCHES[0];
  const pathname = usePathname();

  const isDashboardRoute =
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    ["/admin", "/dentist", "/receptionist"].some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    );

  if (isDashboardRoute) return null;
  function handleCallbackSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    setCallbackSent(true);
    setCallbackPhone("");
  }

  function handleNewsletterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSent(true);
    setNewsletterEmail("");
  }

  return (
    <footer className="mt-auto border-t border-navy-muted bg-navy text-canvas">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* 4-Column + Branch Card Grid (PDF P01 Sec 10) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand & Quick Navigation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-card bg-teal/20 text-teal ring-1 ring-teal/40">
                <ShieldPlus className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-base font-bold">{CLINIC_BRAND.name}</p>
                <p className="text-xs text-canvas/70">Demo Clinical Platform</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-canvas/75">
              {CLINIC_BRAND.tagline}. Engineered for clinical precision,
              transparent pricing, and calm patient care.
            </p>
            <ul className="space-y-2 text-sm text-canvas/80">
              <li>
                <Link href="/services" className="hover:text-mint">
                  Treatments & Procedures
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-mint">
                  Dental Specialists
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="hover:text-mint">
                  Cost & Insurance Calculator
                </Link>
              </li>
              <li>
                <Link href="/cases" className="hover:text-mint">
                  Before & After Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-mint">
                  Dental Journal
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-mint">
                  Oral-Care Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Interactive Map Placeholder & Branch Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-mint">
              Clinic Hours & Map (Demo)
            </h3>
            <div className="rounded-card border border-canvas/15 bg-navy-muted/70 p-4 space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-semibold">{primaryBranch.name}</p>
                  <p className="text-xs text-canvas/75">
                    {primaryBranch.address}
                  </p>
                </div>
              </div>

              <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-canvas/25 bg-navy/60 text-xs text-canvas/70">
                Interactive Clinic Map Placeholder (Demo)
              </div>

              <div className="space-y-1.5 border-t border-canvas/10 pt-2.5 text-xs">
                {primaryBranch.dailyHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between text-canvas/80"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-teal" strokeWidth={1.5} />
                      {item.day}
                    </span>
                    <span className="tabular-nums">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Quick Callback & Emergency */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-mint">
              Callback & Urgent Triage
            </h3>
            <div className="rounded-card border border-crimson/40 bg-crimson/10 p-3.5 text-xs">
              <p className="flex items-center gap-1.5 font-semibold text-canvas">
                <Siren className="h-4 w-4 text-crimson" strokeWidth={1.5} />
                Emergency Dental Care
              </p>
              <p className="mt-1 text-canvas/80 tabular-nums">
                {CLINIC_BRAND.emergencyPhone}
              </p>
              <Link
                href="/contact#emergency"
                className="mt-2 inline-block font-semibold text-mint underline-offset-4 hover:underline"
              >
                Open Emergency Triage Info →
              </Link>
            </div>

            <form onSubmit={handleCallbackSubmit} className="space-y-2">
              <label
                htmlFor="footer-callback-phone"
                className="block text-xs font-medium text-canvas/85"
              >
                Request a Demo Callback
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-callback-phone"
                  type="tel"
                  value={callbackPhone}
                  onChange={(e) => {
                    setCallbackPhone(e.target.value);
                    setCallbackSent(false);
                  }}
                  placeholder="+1 (555) 010-0000"
                  className="w-full rounded-lg border border-canvas/20 bg-navy-muted px-3 py-2 text-xs text-canvas placeholder:text-canvas/45 outline-none focus:border-teal"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-teal px-3 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-teal-hover"
                >
                  Call Me
                </button>
              </div>
              {callbackSent && (
                <p className="text-xs text-mint">
                  Demo callback request recorded (UI preview only).
                </p>
              )}
            </form>
          </div>

          {/* Col 4: Newsletter & Accepted Payments */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-mint">
              Oral Health Newsletter
            </h3>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <label
                htmlFor="footer-newsletter-email"
                className="block text-xs text-canvas/80"
              >
                Monthly preventive care tips from our clinical team.
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setNewsletterSent(false);
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-canvas/20 bg-navy-muted px-3 py-2 text-xs text-canvas placeholder:text-canvas/45 outline-none focus:border-teal"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-teal px-3 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-teal-hover"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              {newsletterSent && (
                <p className="text-xs text-mint">
                  Subscribed in demo preview mode.
                </p>
              )}
            </form>

            <div className="space-y-2 pt-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-canvas/85">
                <CreditCard className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                Supported Payment Rails (Spec)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CLINIC_BRAND.acceptedPayments.map((method) => (
                  <span
                    key={method}
                    className="rounded border border-canvas/15 bg-navy-muted px-2 py-0.5 text-[11px] text-canvas/80"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Demo Notice Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-canvas/15 pt-6 text-xs text-canvas/65 sm:flex-row sm:items-center">
          <p>
            © 2026 {CLINIC_BRAND.name} — Frontend UI Demo (Fictional Sample
            Data Only).
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
              <span className="tabular-nums">{primaryBranch.phone}</span>
            </span>
            <Link href="/contact" className="hover:text-mint">
              Privacy & Patient Rights
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
