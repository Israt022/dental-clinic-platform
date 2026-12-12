import type { Metadata } from "next";
import { DoctorsDirectoryClient } from "@/components/doctors/DoctorsDirectoryClient";

export const metadata: Metadata = {
  title: "Doctors Directory | Dental Care Platform",
  description:
    "Browse demo dental specialists by specialty, clinic branch, gender, spoken languages, and availability.",
};

export default function DoctorsPage() {
  return <DoctorsDirectoryClient />;
}
