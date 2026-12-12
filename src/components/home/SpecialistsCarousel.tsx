import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DOCTORS } from "@/data/doctors";

export function SpecialistsCarousel() {
  return (
    <section className="border-y border-border-clinical bg-ice py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet Our Dental Specialists"
          title="Board-Focused Specialists & Live Slot Previews"
          description="Fictional demo specialist profiles with 4:5 portrait frames, credentials, and demo next-available chair slot badges."
          action={
            <Link
              href="/doctors"
              className="inline-flex min-h-touch items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover"
            >
              <span>All Specialists</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
