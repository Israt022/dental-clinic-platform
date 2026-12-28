
import Link from "next/link";
import { CalendarCheck, MapPin, UserRound } from "lucide-react";
import type { PublicDentist } from "@/services/cmsContent";

interface DoctorCardProps {
  doctor: PublicDentist;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const branches = (doctor.dentistBranches ?? [])
    .map((item) => item.branch?.name)
    .filter((name): name is string => Boolean(name));

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border-clinical bg-canvas transition-colors hover:border-teal/50">
      {/* Dentist Avatar */}
      <div className="relative flex aspect-[5/4] w-full items-center justify-center overflow-hidden border-b border-border-clinical bg-ice">
        {doctor.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={doctor.avatar}
            alt={doctor.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-teal">
              <UserRound className="h-8 w-8" strokeWidth={1.2} />
            </div>
          </div>
        )}

        {doctor.specialty && (
          <span className="absolute left-2 top-2 max-w-[85%] truncate rounded-full bg-mint/95 px-2 py-0.5 text-[10px] font-semibold text-teal ring-1 ring-teal/20">
            {doctor.specialty}
          </span>
        )}
      </div>

      {/* Dentist Information */}
      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          {doctor.yearsExperience !== null && (
            <span className="text-[10px] font-medium text-navy-muted">
              {doctor.yearsExperience}+ years experience
            </span>
          )}

          <h3 className="mt-1 text-base font-bold leading-snug text-navy">
            {doctor.name}
          </h3>

          {doctor.credentials && (
            <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-sky">
              {doctor.credentials}
            </p>
          )}

          {doctor.bio && (
            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-navy-muted/80">
              {doctor.bio}
            </p>
          )}

          {branches.length > 0 && (
            <div className="mt-2 flex items-start gap-1 text-[10px] text-navy-muted">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-teal" />
              <span className="line-clamp-1">{branches.join(", ")}</span>
            </div>
          )}
        </div>

        <div className="mt-3 space-y-2 border-t border-border-clinical pt-2.5">
          <div className="inline-flex w-full items-center justify-center gap-1 rounded-md bg-mint px-2 py-1.5 text-[10px] font-semibold text-emerald">
            <CalendarCheck className="h-3 w-3" strokeWidth={1.5} />
            <span>Accepting Appointments</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <Link
              href="/doctors"
              className="inline-flex min-h-9 items-center justify-center rounded-md border border-border-clinical px-1.5 text-[10px] font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              All Doctors
            </Link>

            <Link
              href="/book"
              className="inline-flex min-h-9 items-center justify-center rounded-md bg-teal px-1.5 text-[10px] font-semibold text-canvas transition-colors hover:bg-teal-hover"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
