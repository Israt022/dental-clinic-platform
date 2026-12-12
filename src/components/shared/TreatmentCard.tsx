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
  const iconProps = { className: "h-5 w-5 text-teal", strokeWidth: 1.5 };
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
      return <Siren className="h-5 w-5 text-crimson" strokeWidth={1.5} />;
    default:
      return <Stethoscope {...iconProps} />;
  }
}

interface TreatmentCardProps {
  service: DentalService;
}

export function TreatmentCard({ service }: TreatmentCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-card border border-border-clinical bg-canvas p-5 transition-colors hover:border-teal/50">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-card bg-mint ring-1 ring-teal/15">
            {renderServiceIcon(service.iconName)}
          </span>
          <span className="rounded-full bg-ice px-2.5 py-1 text-xs font-semibold text-sky ring-1 ring-border-clinical">
            {service.category}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-navy">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-muted/80">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-5 space-y-4 border-t border-border-clinical pt-4">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="block text-navy-muted/70">Starting From</span>
            <span className="text-base font-bold text-navy tabular-nums">
              ${service.basePrice}
            </span>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-navy-muted/70">
              <Clock className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
              Chair Time
            </span>
            <span className="block font-semibold text-navy tabular-nums">
              {service.durationMins} min + {service.bufferMins}m buffer
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-touch items-center justify-center gap-1 rounded-lg border border-border-clinical bg-ice px-3 text-xs font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
          >
            <span>Learn More</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
          <Link
            href={`/book?service=${service.slug}`}
            className="inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-3 text-xs font-semibold text-canvas transition-colors hover:bg-teal-hover"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
