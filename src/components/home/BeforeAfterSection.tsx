import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BEFORE_AFTER_CASES } from "@/data/cases";

export function BeforeAfterSection() {
  const featuredCases = BEFORE_AFTER_CASES.slice(0, 2);

  return (
    <section className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Before & After Smile Gallery"
          title="Standardized Clinical Case Comparisons"
          description="Drag the slider to compare aligned 16:10 demo frames, complete with clinical diagnosis, treatment timeline, and consent reference IDs."
          action={
            <Link
              href="/cases"
              className="inline-flex min-h-touch items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover"
            >
              <span>View All Cases</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredCases.map((item) => (
            <BeforeAfterSlider key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
