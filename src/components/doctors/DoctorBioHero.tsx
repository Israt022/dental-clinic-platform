import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  ChevronRight,
  Globe,
  MapPin,
  Star,
} from "lucide-react";
import { CLINIC_BRANCHES } from "@/data/clinic";
import type { Doctor } from "@/types/clinic";

interface DoctorBioHeroProps {
  doctor: Doctor;
  portraitSrc: string;
}

export function DoctorBioHero({ doctor, portraitSrc }: DoctorBioHeroProps) {
  const branch = CLINIC_BRANCHES.find((b) => b.id === doctor.branchId);

  return (
    <section className="border-b border-border-clinical bg-ice py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-navy-muted/75"
        >
          <Link href="/" className="hover:text-teal">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <Link href="/doctors" className="hover:text-teal">
            Doctors
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="font-medium text-navy">{doctor.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 rounded-card border border-border-clinical bg-canvas p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
          {/* 4:5 Studio Portrait */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card border border-border-clinical bg-ice">
              <Image
                src={portraitSrc}
                alt={`Illustrative demo portrait for ${doctor.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded bg-navy/85 px-2 py-0.5 text-[11px] font-medium text-canvas">
                Illustrative Demo Portrait
              </span>
            </div>
          </div>

          {/* Qualifications, Registration/License ID, Languages, Specialties */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal ring-1 ring-teal/20">
                {doctor.specialty} Specialist
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-ice px-3 py-1 text-xs font-semibold text-amber ring-1 ring-border-clinical tabular-nums">
                <Star
                  className="h-3.5 w-3.5 fill-amber text-amber"
                  strokeWidth={1.5}
                />
                {doctor.demoRating.toFixed(1)} (Demo Rating)
              </span>
              <span className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-navy-muted ring-1 ring-border-clinical tabular-nums">
                {doctor.yearsExperience}+ Years Experience
              </span>
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {doctor.name}
              </h1>
              <p className="mt-1 text-sm font-semibold text-sky">
                {doctor.credentials}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-navy-muted/85 sm:text-base">
              {doctor.bio}
            </p>

            <div className="grid grid-cols-1 gap-3 border-t border-border-clinical pt-4 sm:grid-cols-3">
              <div className="rounded-lg bg-ice p-3">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-navy-muted/75">
                  <BadgeCheck className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                  Registration / License ID
                </span>
                <span className="mt-1 block text-sm font-bold text-navy tabular-nums">
                  {doctor.demoLicenseId}
                </span>
              </div>

              <div className="rounded-lg bg-ice p-3">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-navy-muted/75">
                  <Globe className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                  Spoken Languages
                </span>
                <span className="mt-1 block text-sm font-bold text-navy">
                  {doctor.languages.join(", ")}
                </span>
              </div>

              <div className="rounded-lg bg-ice p-3">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-navy-muted/75">
                  <MapPin className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                  Primary Branch
                </span>
                <span className="mt-1 block text-sm font-bold text-navy">
                  {branch ? branch.name : "Demo Clinic Branch"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
