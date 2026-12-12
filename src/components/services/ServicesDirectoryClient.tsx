"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { EmergencyTriageBanner } from "@/components/shared/EmergencyTriageBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { DENTAL_SERVICES } from "@/data/services";
import type { ServiceCategory } from "@/types/clinic";

type FilterTab = "All" | ServiceCategory;

const CATEGORY_TABS: FilterTab[] = [
  "All",
  "Preventive",
  "Cosmetic",
  "Implants",
  "Orthodontics",
  "Pediatric",
  "Endodontics",
  "Emergency",
];

export function ServicesDirectoryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return DENTAL_SERVICES.filter((service) => {
      const matchesTab =
        activeTab === "All" || service.category === activeTab;

      if (!matchesTab) return false;
      if (!query) return true;

      const haystack = [
        service.name,
        service.category,
        service.shortDescription,
        ...service.symptoms,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [searchQuery, activeTab]);

  return (
    <>
      {/* S1: Clean Page Header + Search treatments by symptom or procedure */}
      <PageHeader
        badge="Treatments Directory (Demo)"
        title="Dental Treatments & Clinical Procedures"
        description="Search by symptom or procedure (e.g., toothache, aligners, crown) to view transparent demo starting fees, chair duration, and step-by-step care guides."
        breadcrumbs={[{ label: "Treatments" }]}
      >
        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search symptom or procedure..."
            aria-label="Search treatments by symptom or procedure"
            className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas pl-10 pr-9 text-sm text-navy placeholder:text-navy-muted/55 outline-none focus:border-teal"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-navy-muted hover:text-navy"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </PageHeader>

      <section className="bg-canvas py-10 sm:py-12">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {/* S2: Specialty Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter treatments by specialty"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-touch rounded-full px-4 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-teal text-canvas"
                      : "border border-border-clinical bg-ice text-navy-muted hover:border-teal/50 hover:text-navy"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* S3: Treatment Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <TreatmentCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-border-clinical bg-ice p-8 text-center">
              <p className="text-base font-bold text-navy">
                No matching treatments found
              </p>
              <p className="mt-1 text-sm text-navy-muted/80">
                Try clearing your search or switching back to All specialties.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("All");
                }}
                className="mt-4 inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-4 text-xs font-semibold text-canvas hover:bg-teal-hover"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* S4: Insurance, Installments & Emergency Triage CTA Banner */}
          <EmergencyTriageBanner showCalculatorCta />
        </div>
      </section>
    </>
  );
}
