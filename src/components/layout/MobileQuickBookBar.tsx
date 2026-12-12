import Link from "next/link";
import { CalendarCheck, PhoneCall } from "lucide-react";
import { CLINIC_BRANCHES } from "@/data/clinic";

export function MobileQuickBookBar() {
  const emergencyHref = `tel:${CLINIC_BRANCHES[0].phone.replace(/[^+\d]/g, "")}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-clinical bg-canvas/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={emergencyHref}
          className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-crimson/30 bg-crimson/5 px-3 text-xs font-semibold text-crimson transition-colors hover:bg-crimson/10"
        >
          <PhoneCall className="h-4 w-4" strokeWidth={1.5} />
          <span>Call Emergency</span>
        </a>

        <Link
          href="/book"
          className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-3 text-xs font-semibold text-canvas transition-colors hover:bg-teal-hover"
        >
          <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
          <span>Book Appointment</span>
        </Link>
      </div>
    </div>
  );
}
