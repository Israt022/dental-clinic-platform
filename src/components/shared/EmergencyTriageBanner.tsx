import Link from "next/link";
import { Calculator, PhoneCall, Siren } from "lucide-react";
import { CLINIC_BRAND } from "@/data/clinic";

interface EmergencyTriageBannerProps {
  showCalculatorCta?: boolean;
}

export function EmergencyTriageBanner({
  showCalculatorCta = true,
}: EmergencyTriageBannerProps) {
  return (
    <section className="rounded-card border border-crimson/25 bg-ice p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson/10 px-3 py-1 text-xs font-semibold text-crimson">
            <Siren className="h-3.5 w-3.5" strokeWidth={1.5} />
            Urgent Dental Care & Flexible Plans
          </span>
          <h3 className="text-xl font-bold text-navy sm:text-2xl">
            Severe Toothache, Trauma, or Need an Instant Cost Estimate?
          </h3>
          <p className="text-sm leading-relaxed text-navy-muted/85">
            Same-day emergency triage slots are prioritized for acute pain or
            swelling. For planned treatments, preview transparent fee ranges and
            0% installment options before booking.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          {showCalculatorCta && (
            <Link
              href="/calculator"
              className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-canvas px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <Calculator className="h-4 w-4 text-teal" strokeWidth={1.5} />
              <span>Estimate Cost</span>
            </Link>
          )}
          <Link
            href="/contact#emergency"
            className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-crimson px-4 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
          >
            <PhoneCall className="h-4 w-4" strokeWidth={1.5} />
            <span>Emergency Triage ({CLINIC_BRAND.emergencyPhone})</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
