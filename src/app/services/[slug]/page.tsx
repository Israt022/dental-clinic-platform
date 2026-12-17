
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { DoctorCard } from "@/components/shared/DoctorCard";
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

  const matchingDoctors = DOCTORS.filter((doctor) =>
    doctor.serviceSlugs.includes(service.slug),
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
                      {service.contraindications.map((item) => (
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
                      <BeforeAfterSlider
                        key={item.id}
                        item={item}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Specialists */}
              {matchingDoctors.length > 0 && (
                <div className="space-y-5">
                  <h2 className="text-xl font-bold text-navy sm:text-2xl">
                    Specialists Performing This Treatment (Demo)
                  </h2>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {matchingDoctors.map((doctor) => (
                      <DoctorCard
                        key={doctor.id}
                        doctor={doctor}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* S5: Booking Widget - Existing flow unchanged */}
            <div className="lg:col-span-4">
              <ServiceBookingWidget service={service} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
