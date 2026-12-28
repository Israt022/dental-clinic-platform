"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Stethoscope } from "lucide-react";

import { DoctorCard } from "@/components/shared/DoctorCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  getPublicDentists,
  type PublicDentist,
} from "@/services/cmsContent";

export function SpecialistsCarousel() {
  const [doctors, setDoctors] = useState<PublicDentist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchDoctors() {
      try {
        setLoading(true);
        setError(null);

        const data = await getPublicDentists();

        if (isMounted) {
          setDoctors(data.slice(0, 4));
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load dental specialists.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDoctors();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="border-y border-border-clinical bg-ice py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet Our Dental Specialists"
          title="Experienced Professionals, Personalized Care"
          description="Meet our dental specialists and explore their professional backgrounds and clinic locations."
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

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-card border border-border-clinical bg-canvas"
              >
                <div className="aspect-[4/5] animate-pulse bg-border-clinical/40" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-border-clinical/50" />
                  <div className="h-5 w-2/3 animate-pulse rounded bg-border-clinical/50" />
                  <div className="h-3 w-full animate-pulse rounded bg-border-clinical/50" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-card border border-border-clinical bg-canvas px-5 py-10 text-center">
            <p className="text-sm font-semibold text-navy">
              Unable to load specialists
            </p>
            <p className="mt-2 text-xs text-navy-muted">{error}</p>
          </div>
        ) : doctors.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-card border border-border-clinical bg-canvas px-5 py-12 text-center">
            <Stethoscope className="mx-auto h-9 w-9 text-teal" />
            <h3 className="mt-3 text-base font-bold text-navy">
              No specialists available yet
            </h3>
            <p className="mt-1 text-sm text-navy-muted">
              Our dental specialists will appear here once their profiles are
              published.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}