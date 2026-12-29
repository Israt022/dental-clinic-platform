import { SectionHeading } from "@/components/shared/SectionHeading";
import { getPublicCareJourney } from "@/services/publicContent";
import { CareTimelineAnimated } from "@/components/home/CareTimelineAnimated";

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

  if (config && config.isActive === false) {
    return null;
  }

  if (steps.length === 0 && highlights.length === 0) {
    return null;
  }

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

        <CareTimelineAnimated steps={steps} highlights={highlights} />
      </div>
    </section>
  );
}
