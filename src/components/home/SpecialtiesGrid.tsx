"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { getPublicDentalServices } from "@/services/cmsContent";
import type { CmsDentalService } from "@/services/cmsContent";

export function SpecialtiesGrid() {
  const [services, setServices] = useState<CmsDentalService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchServices = async () => {
      try {
        const data = await getPublicDentalServices();

        if (mounted) {
          setServices(data.filter((service) => service.isActive).slice(0, 6));
        }
      } catch (error) {
        console.error("Failed to load featured services:", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchServices();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Dental Specialties"
          title="Evidence-Based Care With Transparent Pricing"
          description="Explore our dental treatments with transparent pricing, estimated chair duration, and dedicated sanitization buffer."
          action={
            <Link
              href="/services"
              className="inline-flex min-h-touch items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover"
            >
              <span>Explore All Treatments</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          }
        />

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        ) : services.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <TreatmentCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-sm text-slate-500">
            No featured treatments are currently available.
          </p>
        )}
      </div>
    </section>
  );
}