"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, MapPin, Phone, Siren } from "lucide-react";
import { CLINIC_BRANCHES } from "@/data/clinic";
import { usePathname } from "next/navigation";

export function ClinicalTopbar() {
  const pathname = usePathname();

  const isDashboardRoute =
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    ["/admin", "/dentist", "/receptionist"].some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    );

  if (isDashboardRoute) return null;

  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    CLINIC_BRANCHES[0].id
  );

  const activeBranch =
    CLINIC_BRANCHES.find((b) => b.id === selectedBranchId) ?? CLINIC_BRANCHES[0];

  return (
    <div className="bg-navy text-canvas border-b border-navy-muted/60">
      <div className="mx-auto flex h-topbar max-w-7xl items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
        {/* Left: Opening hours + Branch selector */}
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="hidden items-center gap-1.5 text-mint sm:inline-flex shrink-0">
            <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            <span className="tabular-nums">{activeBranch.hoursSummary}</span>
          </span>

          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-teal"
              strokeWidth={1.5}
            />
            <label htmlFor="topbar-branch-select" className="sr-only">
              Select clinic branch
            </label>
            <select
              id="topbar-branch-select"
              value={selectedBranchId}
              onChange={(e) => setSelectedBranchId(e.target.value)}
              className="max-w-[190px] truncate rounded bg-navy-muted/80 px-2 py-0.5 text-xs text-canvas outline-none ring-1 ring-canvas/15 focus:ring-teal sm:max-w-none"
            >
              {CLINIC_BRANCHES.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right: Click-to-call + Emergency Dental Care */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${activeBranch.phone.replace(/[^+\d]/g, "")}`}
            className="hidden items-center gap-1.5 text-canvas/90 transition-colors hover:text-mint md:inline-flex tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
            <span>{activeBranch.phone}</span>
          </a>

          <Link
            href="/contact#emergency"
            className="inline-flex items-center gap-1.5 rounded-full bg-crimson/20 px-2.5 py-0.5 font-medium text-canvas ring-1 ring-crimson/60 transition-colors hover:bg-crimson/35"
          >
            <Siren className="h-3.5 w-3.5 text-crimson" strokeWidth={1.5} />
            <span>Emergency Dental Care</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
