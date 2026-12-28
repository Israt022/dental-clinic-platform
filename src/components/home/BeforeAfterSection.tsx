
import Link from "next/link";
import {
  ArrowRight,
  Images,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { getPublicBeforeAfterCases, PublicBeforeAfterCase } from "@/services/cmsContent";

export async function BeforeAfterSection() {
  let cases: PublicBeforeAfterCase[] = [];
  let hasError = false;

  try {
    cases = await getPublicBeforeAfterCases();
  } catch (error) {
    console.error("Failed to load clinical cases:", error);
    hasError = true;
  }

  const featuredCases = cases.slice(0, 2);

  return (
    <section className="relative overflow-hidden bg-[#F5F9FA] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <Sparkles size={13} />
              Smile Transformation Gallery
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl lg:text-4xl">
              Real Results.
              <span className="text-teal-700">
                {" "}Confident Smiles.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Explore real clinical transformations performed
              by our dental professionals.
            </p>
          </div>

          <Link
            href="/cases"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2942] shadow-sm transition-all hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
          >
            Explore All Cases
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Cases */}
        {featuredCases.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredCases.map((item) => (
              <div
                key={item.id}
                className="min-w-0"
              >
                <BeforeAfterSlider
                  item={item}
                  compact
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Images size={23} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-[#0F2942]">
              {hasError
                ? "Gallery temporarily unavailable"
                : "New transformations coming soon"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              {hasError
                ? "Please visit again later to explore our clinical cases."
                : "Our approved clinical transformations will appear here soon."}
            </p>
          </div>
        )}

        {/* Trust Note */}
        {featuredCases.length > 0 && (
          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
            <ShieldCheck size={15} className="text-teal-700" />
            Clinically reviewed and approved cases
          </div>
        )}
      </div>
    </section>
  );
}
