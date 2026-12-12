import {
  CalendarCheck,
  ClipboardCheck,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CARE_JOURNEY_STEPS, STERILIZATION_HIGHLIGHTS } from "@/data/clinic";

function renderJourneyIcon(iconName: string) {
  const props = { className: "h-5 w-5 text-teal", strokeWidth: 1.5 };
  switch (iconName) {
    case "ScanLine":
      return <ScanLine {...props} />;
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "ClipboardCheck":
      return <ClipboardCheck {...props} />;
    default:
      return <CalendarCheck {...props} />;
  }
}

export function CareTimelineSection() {
  return (
    <section className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Care Journey & Sterilization"
          title="Predictable 4-Step Visit Flow & Clinical Hygiene"
          description="From online booking to 3D CBCT diagnostics and Class-B autoclave sterilization, every step is built for patient trust."
        />

        {/* 4-Step Timeline */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARE_JOURNEY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-card border border-border-clinical bg-ice p-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-card bg-canvas ring-1 ring-border-clinical">
                  {renderJourneyIcon(item.iconName)}
                </span>
                <span className="text-xs font-bold text-teal tabular-nums">
                  Step 0{item.step}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-muted/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sterilization & Equipment Highlights */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-card border border-border-clinical bg-mint p-6 md:grid-cols-3">
          {STERILIZATION_HIGHLIGHTS.map((highlight) => (
            <div key={highlight.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-teal ring-1 ring-teal/20">
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <h4 className="text-sm font-bold text-navy">
                  {highlight.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-navy-muted/85">
                  {highlight.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
