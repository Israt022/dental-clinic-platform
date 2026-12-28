
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  UserRound,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ProcedureBreakdown } from "@/components/services/ProcedureBreakdown";
import { ServiceBookingWidget } from "@/components/services/ServiceBookingWidget";
import { ServiceDetailHero } from "@/components/services/ServiceDetailHero";
import { BEFORE_AFTER_CASES } from "@/data/cases";
import { DOCTORS } from "@/data/doctors";
import {
  getPublicDentalServices,
  type CmsDentalService,
} from "@/services/cmsContent";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function getServiceBySlug(
  slug: string,
): Promise<CmsDentalService | null> {
  try {
    const services = await getPublicDentalServices();

    return services.find((service) => service.slug === slug) ?? null;
  } catch (error) {
    console.error("PUBLIC SERVICE DETAIL FETCH ERROR:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Treatment Not Found | Dental Care Platform",
    };
  }

  return {
    title: `${service.name} | Dental Care Platform`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const matchingCases = BEFORE_AFTER_CASES.filter(
    (item) => item.serviceSlug === service.slug,
  );

  // These are existing demo doctors, not CMS dentist profiles.
  const matchingDoctors = DOCTORS.filter((doctor) =>
    (doctor.serviceSlugs ?? []).includes(service.slug),
  );

  return (
    <>
      {/* S1: Breadcrumb + Treatment Hero */}
      <ServiceDetailHero service={service} />

      <section className="bg-canvas py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Clinical Content */}
            <div className="space-y-12 lg:col-span-8">
              {/* S2: Procedure Breakdown */}
              <ProcedureBreakdown steps={service.steps} />

              {/* S3: FAQs + Contraindications */}
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-navy sm:text-2xl">
                  Pre-Op &amp; Post-Op Care FAQs &amp; Contraindications
                </h2>

                <FaqAccordion items={service.faqs} />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-card border border-teal/20 bg-mint p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-navy">
                      <CheckCircle2
                        className="h-4 w-4 text-emerald"
                        strokeWidth={1.5}
                      />
                      Post-Op Care Guidance
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-navy-muted">
                      {service.postOpSummary}
                    </p>
                  </div>

                  <div className="rounded-card border border-amber/25 bg-ice p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-navy">
                      <AlertTriangle
                        className="h-4 w-4 text-amber"
                        strokeWidth={1.5}
                      />
                      Clinical Contraindications
                    </h3>

                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-navy-muted">
                      {(service.contraindications ?? []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* S4: Before/After Cases */}
              {matchingCases.length > 0 && (
                <div className="space-y-5">
                  <h2 className="text-xl font-bold text-navy sm:text-2xl">
                    Before &amp; After Cases for This Procedure (Demo)
                  </h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {matchingCases.map((item) => (
                      <BeforeAfterSlider key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {/* S5: Related Demo Specialists */}
              {matchingDoctors.length > 0 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                      Our Specialists
                    </span>

                    <h2 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                      Specialists Performing This Treatment
                    </h2>

                    <p className="mt-1 text-sm text-navy-muted">
                      Illustrative specialist profiles associated with this
                      treatment.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {matchingDoctors.map((doctor) => (
                      <article
                        key={doctor.id}
                        className="flex flex-col rounded-xl border border-border-clinical bg-ice p-4"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-teal">
                            <UserRound
                              className="h-6 w-6"
                              strokeWidth={1.4}
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-navy">
                              {doctor.name}
                            </h3>

                            <p className="mt-0.5 text-xs font-medium text-sky">
                              {doctor.credentials}
                            </p>

                            <p className="mt-1 text-xs text-navy-muted">
                              {doctor.specialty}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-navy-muted">
                          {doctor.bio}
                        </p>

                        <div className="mt-3 flex items-center justify-between border-t border-border-clinical pt-3">
                          <span className="text-[11px] text-navy-muted">
                            {doctor.yearsExperience}+ years experience
                          </span>

                          <Link
                            href={`/doctors/${doctor.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-teal hover:text-teal-hover"
                          >
                            View Profile
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* S6: Booking Widget - Existing flow unchanged */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <ServiceBookingWidget service={service} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
