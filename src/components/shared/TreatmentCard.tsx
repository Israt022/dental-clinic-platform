
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Clock,
  HeartHandshake,
  ShieldPlus,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import type { DentalService } from "@/types/clinic";

function renderServiceIcon(iconName: string) {
  const iconProps = {
    className: "h-6 w-6 text-teal",
    strokeWidth: 1.6,
  };

  switch (iconName) {
    case "Sparkles":
      return <Sparkles {...iconProps} />;
    case "Smile":
      return <Smile {...iconProps} />;
    case "ShieldPlus":
      return <ShieldPlus {...iconProps} />;
    case "Activity":
      return <Activity {...iconProps} />;
    case "HeartHandshake":
      return <HeartHandshake {...iconProps} />;
    case "Siren":
      return <Siren className="h-6 w-6 text-crimson" strokeWidth={1.6} />;
    default:
      return <Stethoscope {...iconProps} />;
  }
}

interface TreatmentCardProps {
  service: DentalService;
}

export function TreatmentCard({ service }: TreatmentCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border-clinical bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg hover:shadow-teal/5">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint ring-1 ring-teal/10 transition-transform duration-300 group-hover:scale-105">
          {renderServiceIcon(service.iconName)}
        </span>

        <span className="rounded-full bg-ice px-3 py-1.5 text-[11px] font-semibold text-sky ring-1 ring-border-clinical">
          {service.category}
        </span>
      </div>

      <div className="mt-5 flex-1">
        <h3 className="text-lg font-bold tracking-tight text-navy transition-colors group-hover:text-teal">
          {service.name}
        </h3>

        <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-navy-muted/80">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-5 rounded-xl bg-ice/70 p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="text-xs font-medium text-navy-muted/70">
              Starting From
            </span>
            <p className="mt-1 text-2xl font-bold tracking-tight text-navy tabular-nums">
              ${service.basePrice}
            </p>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center justify-end gap-1 text-xs font-medium text-navy-muted/70">
              <Clock className="h-3.5 w-3.5 text-teal" />
              Chair Time
            </span>
            <p className="mt-1 text-sm font-semibold text-navy tabular-nums">
              {service.durationMins} min
            </p>
            <p className="text-[11px] text-navy-muted/70">
              + {service.bufferMins}m buffer
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border-clinical px-3 text-xs font-semibold text-navy transition-all hover:border-teal hover:bg-mint hover:text-teal"
        >
          Learn More
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <Link
          href={`/book?service=${service.slug}`}
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal px-3 text-xs font-semibold text-white transition-colors hover:bg-teal-hover"
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}
