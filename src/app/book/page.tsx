
import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingWizard } from "@/components/appointments/BookingWizard";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Book Appointment | Serene Dental Care",
  description:
    "Book your dental appointment by selecting a treatment, clinic branch, dentist, and available time slot.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHeader
        badge="Online Appointment Booking"
        title="Schedule Your Dental Visit"
        description="Choose your treatment, preferred clinic branch, dentist, and available appointment time."
        breadcrumbs={[{ label: "Book Appointment" }]}
      />

      <section className="bg-ice py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-card border border-border-clinical bg-canvas p-8 text-sm text-navy-muted">
                Loading appointment booking...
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
