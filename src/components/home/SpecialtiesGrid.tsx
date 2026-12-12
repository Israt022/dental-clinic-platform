import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { DENTAL_SERVICES } from "@/data/services";

export function SpecialtiesGrid() {
  // PDF P01 Sec 04: 6-Card Grid of Core Dental Specialties
  const featuredServices = DENTAL_SERVICES.slice(0, 6);

  return (
    <section className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Dental Specialties"
          title="Evidence-Based Care With Transparent Pricing"
          description="Every procedure lists its starting fee, typical chair duration, and dedicated 10-minute operatory sanitization buffer."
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

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <TreatmentCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
