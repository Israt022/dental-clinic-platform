import Link from "next/link";
import {
  CalendarCheck,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { DentalService } from "@/types/clinic";

interface ServiceDetailHeroProps {
  service: DentalService;
}

export function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="border-b border-border-clinical bg-ice py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-navy-muted/75"
        >
          <Link href="/" className="hover:text-teal">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <Link href="/services" className="hover:text-teal">
            Treatments
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="font-medium text-navy">{service.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <span className="inline-flex items-center rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal ring-1 ring-teal/20">
              {service.category} • Clinical Procedure Guide (Demo)
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {service.name}
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-navy-muted/85 sm:text-base">
              {service.overview}
            </p>

            {/* Anesthesia / Pain-Free Note */}
            <div className="flex items-start gap-2.5 rounded-card border border-teal/20 bg-mint p-3.5 text-xs text-navy">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                strokeWidth={1.5}
              />
              <div>
                <span className="font-semibold">
                  Anesthesia &amp; Comfort Protocol:{" "}
                </span>
                <span className="text-navy-muted">{service.anesthesiaNote}</span>
              </div>
            </div>
          </div>

          {/* Key Specs & Instant Book CTA */}
          <div className="rounded-card border border-border-clinical bg-canvas p-5 shadow-sm lg:col-span-4">
            <div className="grid grid-cols-2 gap-4 border-b border-border-clinical pb-4">
              <div>
                <span className="block text-xs text-navy-muted/70">
                  Demo Starting Fee
                </span>
                <span className="mt-0.5 block text-2xl font-bold text-navy tabular-nums">
                  ${service.basePrice}
                </span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-xs text-navy-muted/70">
                  <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                  Chair Time
                </span>
                <span className="mt-0.5 block text-sm font-bold text-navy tabular-nums">
                  {service.durationMins} min
                </span>
                <span className="block text-[11px] text-navy-muted/75 tabular-nums">
                  +{service.bufferMins} min sanitization
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              <Link
                href={`/book?service=${service.slug}`}
                className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
              >
                <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
                <span>Book This Treatment</span>
              </Link>
              <Link
                href="/calculator"
                className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-xs font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <Sparkles className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                <span>Calculate Installments</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
