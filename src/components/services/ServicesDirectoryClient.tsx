
"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { EmergencyTriageBanner } from "@/components/shared/EmergencyTriageBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { getPublicDentalServices, type CmsDentalService } from "@/services/cmsContent";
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
  const [services, setServices] = useState<CmsDentalService[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadServices() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getPublicDentalServices();

        if (isMounted) {
          setServices(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load treatments.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return services.filter((service) => {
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
  }, [services, searchQuery, activeTab]);

  return (
    <>
      <PageHeader
        badge="Treatments Directory"
        title="Dental Treatments & Clinical Procedures"
        description="Search by symptom or procedure (e.g., toothache, aligners, crown) to explore our treatments, starting fees, chair durations, and care guides."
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
                  className={`min-h-touch rounded-full px-4 text-xs font-semibold transition-colors ${isActive
                      ? "bg-teal text-canvas"
                      : "border border-border-clinical bg-ice text-navy-muted hover:border-teal/50 hover:text-navy"
                    }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-72 animate-pulse rounded-card border border-border-clinical bg-ice"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-card border border-red-200 bg-red-50 p-8 text-center">
              <p className="text-base font-bold text-red-700">
                Unable to load treatments
              </p>
              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-teal px-4 py-2 text-xs font-semibold text-white"
              >
                Try Again
              </button>
            </div>
          ) : filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <TreatmentCard
                  key={service.id}
                  service={service}
                />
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

          <EmergencyTriageBanner showCalculatorCta />
        </div>
      </section>
    </>
  );
}
