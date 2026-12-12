import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Star } from "lucide-react";
import type { Doctor } from "@/types/clinic";

const DOCTOR_PORTRAITS: Record<string, string> = {
  "dr-ariful-hassan": "/images/doctors/doctor-1.jpg",
  "dr-nadia-rahman": "/images/doctors/doctor-2.jpg",
  "dr-tariq-mahmud": "/images/doctors/doctor-3.jpg",
  "dr-farhana-kabir": "/images/doctors/doctor-4.jpg",
};

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const portraitSrc =
    DOCTOR_PORTRAITS[doctor.slug] ?? "/images/doctors/doctor-1.jpg";

  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-border-clinical bg-canvas transition-colors hover:border-teal/50">
      {/* 4:5 Portrait Frame (PDF Section 2.2) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-border-clinical bg-ice">
        <Image
          src={portraitSrc}
          alt={`Illustrative demo portrait for ${doctor.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-mint/95 px-2.5 py-0.5 text-[11px] font-semibold text-teal ring-1 ring-teal/20">
          {doctor.specialty}
        </span>
        <span className="absolute bottom-2.5 left-2.5 rounded bg-navy/80 px-2 py-0.5 text-[10px] font-medium text-canvas">
          Demo Portrait
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber text-amber" strokeWidth={1.5} />
              {doctor.demoRating.toFixed(1)} (Demo)
            </span>
            <span className="text-xs font-medium text-navy-muted/70 tabular-nums">
              {doctor.yearsExperience}+ yrs exp
            </span>
          </div>

          <h3 className="mt-2 text-lg font-bold text-navy">{doctor.name}</h3>
          <p className="mt-0.5 text-xs font-medium text-sky">
            {doctor.credentials}
          </p>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-navy-muted/80">
            {doctor.bio}
          </p>
        </div>

        <div className="mt-4 space-y-3 border-t border-border-clinical pt-3.5">
          <div className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-mint px-2.5 py-1.5 text-xs font-semibold text-emerald">
            <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="truncate tabular-nums">
              {doctor.demoNextSlotLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/doctors/${doctor.slug}`}
              className="inline-flex min-h-touch items-center justify-center rounded-lg border border-border-clinical bg-ice px-2.5 text-xs font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              View Profile
            </Link>
            <Link
              href={`/book?doctor=${doctor.slug}`}
              className="inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-teal-hover"
            >
              Book Doctor
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
