import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingWizard } from "@/components/appointments/BookingWizard";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Book Appointment (Demo Wizard) | Dental Care Platform",
  description:
    "Interactive 4-step dental appointment booking wizard preview with mock chair slots and duration calculation.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHeader
        badge="4-Step Appointment Wizard (Demo UI)"
        title="Schedule Your Dental Visit"
        description="Select a treatment and clinic branch, pick an illustrative specialist chair slot, and preview your booking summary. No real booking or payment is processed."
        breadcrumbs={[{ label: "Book Appointment" }]}
      />

      <section className="bg-ice py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-card border border-border-clinical bg-canvas p-8 text-sm text-navy-muted">
                Loading appointment wizard...
              </div>
            }
          >
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </>
  );
}
