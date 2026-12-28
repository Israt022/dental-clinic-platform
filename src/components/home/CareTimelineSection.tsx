
import {
  CalendarCheck,
  ClipboardCheck,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { getPublicCareJourney } from "@/services/publicContent";

function renderJourneyIcon(iconName: string) {
  const props = {
    className: "h-5 w-5 text-teal",
    strokeWidth: 1.5 as const,
  };

  switch (iconName) {
    case "ScanLine":
      return <ScanLine {...props} />;
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "ClipboardCheck":
      return <ClipboardCheck {...props} />;
    case "Sparkles":
      return <Sparkles {...props} />;
    default:
      return <CalendarCheck {...props} />;
  }
}

export async function CareTimelineSection() {
  let content = null;

  try {
    content = await getPublicCareJourney();
  } catch (error) {
    console.error("Failed to load care journey content:", error);
  }

  const config = content?.config;
  const steps = content?.steps ?? [];
  const highlights = content?.highlights ?? [];

  return (
    <section className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={
            config?.eyebrow ?? "Patient Care Journey & Sterilization"
          }
          title={
            config?.title ?? "Your Journey to a Healthier Smile"
          }
          description={
            config?.description ??
            "From your first appointment to personalized treatment and follow-up care, every step is designed around your comfort and safety."
          }
        />

        {steps.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div
                key={item.id}
                className="rounded-card border border-border-clinical bg-ice p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-card bg-canvas ring-1 ring-border-clinical">
                    {renderJourneyIcon(item.iconName)}
                  </span>

                  <span className="text-xs font-bold text-teal tabular-nums">
                    Step {String(item.step).padStart(2, "0")}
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
        ) : (
          <div className="mt-8 rounded-card border border-border-clinical bg-ice px-6 py-10 text-center">
            <CalendarCheck className="mx-auto h-8 w-8 text-teal" />

            <h3 className="mt-3 text-base font-bold text-navy">
              Care Journey Coming Soon
            </h3>

            <p className="mt-2 text-sm text-navy-muted">
              Our patient care journey details will be available here soon.
            </p>
          </div>
        )}

        {highlights.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-card border border-border-clinical bg-mint p-6 md:grid-cols-3">
            {highlights.map((highlight) => (
              <div key={highlight.id} className="flex items-start gap-3">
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
        ) : (
          <div className="mt-6 rounded-card border border-border-clinical bg-mint px-6 py-6 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-teal" />

            <h3 className="mt-2 text-sm font-bold text-navy">
              Our Clinical Hygiene Standards
            </h3>

            <p className="mt-1 text-xs text-navy-muted">
              More information about our sterilization and patient safety
              practices will be available soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
