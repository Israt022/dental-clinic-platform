import type { Metadata } from "next";
import { ServicesDirectoryClient } from "@/components/services/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "Treatments Directory | Dental Care Platform",
  description:
    "Browse dental treatments by specialty or symptom with transparent demo fees and chair durations.",
};

export default function ServicesPage() {
  return <ServicesDirectoryClient />;
}
