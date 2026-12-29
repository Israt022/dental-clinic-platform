import { HeroQuickBook } from "@/components/home/HeroQuickBook";
import { SpecialtiesGrid } from "@/components/home/SpecialtiesGrid";
import { CalculatorTeaser } from "@/components/home/CalculatorTeaser";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { SpecialistsCarousel } from "@/components/home/SpecialistsCarousel";
import { CareTimelineSection } from "@/components/home/CareTimelineSection";
import { ClinicalFaqsSection } from "@/components/home/ClinicalFaqsSection";
import { ReviewsAndJournalSection } from "@/components/home/ReviewsAndJournalSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      {/* Sec 01 (Topbar), Sec 02 (Sticky Header) & Sec 10 (Footer) live in layout.tsx */}
      <HeroQuickBook />
      <SpecialtiesGrid />
      <CalculatorTeaser />
      <BeforeAfterSection />
      <SpecialistsCarousel />
      <CareTimelineSection />
      <ClinicalFaqsSection />
      <ReviewsAndJournalSection />
    </>
  );
}
