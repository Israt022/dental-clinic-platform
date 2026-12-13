// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import {
//   CalendarCheck,
//   ChevronDown,
//   Menu,
//   ShieldPlus,
//   UserRound,
//   X,
// } from "lucide-react";
// import { AnimatePresence, motion } from "motion/react";
// import { CLINIC_BRAND } from "@/data/clinic";
// import { DENTAL_SERVICES } from "@/data/services";
// import type { ServiceCategory } from "@/types/clinic";

// const NAV_LINKS = [
//   { label: "Doctors", href: "/doctors" },
//   { label: "Smile Gallery", href: "/cases" },
//   { label: "Cost Calculator", href: "/calculator" },
//   { label: "Blog", href: "/blog" },
//   { label: "Shop", href: "/shop" },
//   { label: "Contact", href: "/contact" },
// ] as const;

// const SPECIALTY_GROUPS: ServiceCategory[] = [
//   "Preventive",
//   "Cosmetic",
//   "Orthodontics",
//   "Implants",
//   "Endodontics",
//   "Pediatric",
//   "Emergency",
// ];

// export function StickyHeader() {
//   const [megaMenuOpen, setMegaMenuOpen] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="sticky top-0 z-40 border-b border-border-clinical bg-canvas/90 backdrop-blur-md">
//       <div className="mx-auto flex h-header max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
//         {/* Wordmark */}
//         <Link
//           href="/"
//           className="flex items-center gap-2.5 text-navy transition-opacity hover:opacity-90"
//         >
//           <span className="flex h-10 w-10 items-center justify-center rounded-card bg-mint text-teal ring-1 ring-border-clinical">
//             <ShieldPlus className="h-5 w-5" strokeWidth={1.5} />
//           </span>
//           <div className="leading-tight">
//             <span className="block text-base font-bold tracking-tight text-navy">
//               {CLINIC_BRAND.name}
//             </span>
//             <span className="block text-[11px] font-medium text-navy-muted/70">
//               Clinical Platform (Demo)
//             </span>
//           </div>
//         </Link>

//         {/* Desktop Navigation */}
//         <nav
//           aria-label="Primary Navigation"
//           className="hidden items-center gap-1 lg:flex"
//         >
//           {/* Treatments Mega-Menu Trigger */}
//           <div
//             className="relative"
//             onMouseEnter={() => setMegaMenuOpen(true)}
//             onMouseLeave={() => setMegaMenuOpen(false)}
//           >
//             <button
//               type="button"
//               onClick={() => setMegaMenuOpen((prev) => !prev)}
//               aria-expanded={megaMenuOpen}
//               className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
//             >
//               <span>Treatments</span>
//               <ChevronDown
//                 className={`h-4 w-4 transition-transform duration-200 ${megaMenuOpen ? "rotate-180 text-teal" : ""
//                   }`}
//                 strokeWidth={1.5}
//               />
//             </button>

//             <AnimatePresence>
//               {megaMenuOpen && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 6 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: 6 }}
//                   transition={{ duration: 0.2 }}
//                   className="absolute left-0 top-full w-[560px] pt-2"
//                 >
//                   <div className="rounded-card border border-border-clinical bg-canvas p-5 shadow-lg">
//                     <div className="mb-3 flex items-center justify-between border-b border-border-clinical pb-2.5">
//                       <span className="text-xs font-semibold uppercase tracking-wider text-navy-muted/70">
//                         Treatments by Specialty
//                       </span>
//                       <Link
//                         href="/services"
//                         onClick={() => setMegaMenuOpen(false)}
//                         className="text-xs font-semibold text-teal hover:text-teal-hover"
//                       >
//                         View All Services →
//                       </Link>
//                     </div>
//                     <div className="grid grid-cols-2 gap-3">
//                       {SPECIALTY_GROUPS.map((category) => {
//                         const items = DENTAL_SERVICES.filter(
//                           (s) => s.category === category
//                         );
//                         if (items.length === 0) return null;
//                         return (
//                           <div key={category} className="space-y-1">
//                             <p className="text-xs font-semibold text-navy">
//                               {category}
//                             </p>
//                             {items.map((service) => (
//                               <Link
//                                 key={service.id}
//                                 href={`/services/${service.slug}`}
//                                 onClick={() => setMegaMenuOpen(false)}
//                                 className="block rounded-lg px-2 py-1.5 text-sm text-navy-muted transition-colors hover:bg-mint hover:text-teal"
//                               >
//                                 <span className="block font-medium">
//                                   {service.name}
//                                 </span>
//                                 <span className="text-xs text-navy-muted/70 tabular-nums">
//                                   From ${service.basePrice} • {service.durationMins}{" "}
//                                   min
//                                 </span>
//                               </Link>
//                             ))}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {NAV_LINKS.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className="rounded-lg px-3 py-2 text-sm font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
//             >
//               {link.label}
//             </Link>
//           ))}
//         </nav>

//         {/* Desktop Actions */}
//         <div className="hidden items-center gap-2.5 lg:flex">
//           <Link href={'/login'}>
//             <button
//               type="button"
//               title="Patient Portal login is excluded in this public frontend phase"
//               className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical bg-ice px-3.5 py-2 text-sm font-medium text-navy-muted/60"
//             >
//               <UserRound className="h-4 w-4" strokeWidth={1.5} />
//               <span>Patient Login</span>
//             </button>
//           </Link>

//           <Link
//             href="/book"
//             className="inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
//           >
//             <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
//             <span>Book Appointment</span>
//           </Link>
//         </div>

//         {/* Mobile / Tablet Menu Button (min 44x44px touch target) */}
//         <button
//           type="button"
//           onClick={() => setMobileMenuOpen((prev) => !prev)}
//           aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={mobileMenuOpen}
//           className="inline-flex min-h-touch min-w-touch items-center justify-center rounded-lg border border-border-clinical bg-canvas text-navy lg:hidden"
//         >
//           {mobileMenuOpen ? (
//             <X className="h-5 w-5" strokeWidth={1.5} />
//           ) : (
//             <Menu className="h-5 w-5" strokeWidth={1.5} />
//           )}
//         </button>
//       </div>

//       {/* Mobile / Tablet Slide-Over Drawer */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -6 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.2 }}
//             className="border-t border-border-clinical bg-canvas px-4 py-4 lg:hidden"
//           >
//             <nav aria-label="Mobile Navigation" className="space-y-1">
//               <Link
//                 href="/services"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="flex min-h-touch items-center justify-between rounded-lg px-3 text-sm font-semibold text-navy hover:bg-ice"
//               >
//                 <span>All Treatments</span>
//                 <span className="text-xs text-teal">Directory</span>
//               </Link>
//               {NAV_LINKS.map((link) => (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   onClick={() => setMobileMenuOpen(false)}
//                   className="flex min-h-touch items-center rounded-lg px-3 text-sm font-medium text-navy-muted hover:bg-ice hover:text-teal"
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//             </nav>
//             <div className="mt-4 flex flex-col gap-2 border-t border-border-clinical pt-4">
//               <button
//                 type="button"
//                 disabled
//                 className="inline-flex min-h-touch cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-sm font-medium text-navy-muted/60"
//               >
//                 <UserRound className="h-4 w-4" strokeWidth={1.5} />
//                 <span>Patient Login (Coming Soon)</span>
//               </button>
//               <Link
//                 href="/book"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas hover:bg-teal-hover"
//               >
//                 <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
//                 <span>Book Appointment</span>
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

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
import type { User } from "@supabase/supabase-js";
import { CLINIC_BRAND } from "@/data/clinic";
import { DENTAL_SERVICES } from "@/data/services";
import type { ServiceCategory } from "@/types/clinic";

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
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Listen for Supabase authentication changes
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setUser(data.session?.user ?? null);
        setAuthLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    setUser(null);
    setMobileMenuOpen(false);
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-clinical bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-header max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-navy transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-card bg-mint text-teal ring-1 ring-border-clinical">
            <ShieldPlus className="h-5 w-5" strokeWidth={1.5} />
          </span>

          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-navy">
              {CLINIC_BRAND.name}
            </span>
            <span className="block text-[11px] font-medium text-navy-muted/70">
              Clinical Platform (Demo)
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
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
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
            >
              <span>Treatments</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${megaMenuOpen ? "rotate-180 text-teal" : ""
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
                  className="absolute left-0 top-full w-[560px] pt-2"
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
                          (s) => s.category === category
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
              className="rounded-lg px-3 py-2 text-sm font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {!authLoading && (
            user ? (
              <>
                <div className="inline-flex items-center gap-2 rounded-lg border border-border-clinical bg-ice px-3.5 py-2 text-sm font-medium text-navy">
                  <UserRound className="h-4 w-4 text-teal" />
                  <span>Patient Account</span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical px-3.5 py-2 text-sm font-medium text-navy-muted transition-colors hover:bg-ice hover:text-teal"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical bg-ice px-3.5 py-2 text-sm font-medium text-navy transition-colors hover:bg-mint hover:text-teal"
                >
                  <UserRound className="h-4 w-4" strokeWidth={1.5} />
                  Patient Login
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center rounded-lg border border-teal px-3.5 py-2 text-sm font-semibold text-teal transition-colors hover:bg-mint"
                >
                  Create Account
                </Link>
              </>
            )
          )}

          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
            <span>Book Appointment</span>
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
                {user ? (
                  <>
                    <div className="flex min-h-touch items-center gap-2 rounded-lg bg-ice px-4 text-sm font-medium text-navy">
                      <UserRound className="h-4 w-4 text-teal" />
                      <span>Patient Account</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical px-4 text-sm font-medium text-navy hover:bg-ice"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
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
