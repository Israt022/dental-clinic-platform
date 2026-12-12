"use client";

import { useMemo, useState } from "react";
import { Award, Filter, ShieldCheck } from "lucide-react";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { PageHeader } from "@/components/shared/PageHeader";
import { CLINIC_BRANCHES } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import type { ServiceCategory } from "@/types/clinic";

const SPECIALTY_OPTIONS: ("All" | ServiceCategory)[] = [
  "All",
  "Preventive",
  "Cosmetic",
  "Implants",
  "Orthodontics",
  "Endodontics",
  "Pediatric",
  "Emergency",
];

const LANGUAGE_OPTIONS = ["All", "English", "Bengali", "Hindi"] as const;

export function DoctorsDirectoryClient() {
  const [specialty, setSpecialty] = useState<"All" | ServiceCategory>("All");
  const [branchId, setBranchId] = useState<string>("All");
  const [gender, setGender] = useState<"All" | "Female" | "Male">("All");
  const [language, setLanguage] = useState<string>("All");
  const [availableTodayOnly, setAvailableTodayOnly] = useState(false);

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      if (specialty !== "All" && doc.specialty !== specialty) return false;
      if (branchId !== "All" && doc.branchId !== branchId) return false;
      if (gender !== "All" && doc.gender !== gender) return false;
      if (language !== "All" && !doc.languages.includes(language)) return false;
      if (availableTodayOnly && !doc.availableToday) return false;
      return true;
    });
  }, [specialty, branchId, gender, language, availableTodayOnly]);

  function resetFilters() {
    setSpecialty("All");
    setBranchId("All");
    setGender("All");
    setLanguage("All");
    setAvailableTodayOnly(false);
  }

  return (
    <>
      {/* S1: Header + Filter Bar */}
      <PageHeader
        badge="Specialists Directory (Demo)"
        title="Meet Our Dental Specialists"
        description="Filter fictional demo specialist profiles by specialty, clinic branch, gender, spoken languages, or today's chair availability."
        breadcrumbs={[{ label: "Doctors" }]}
      />

      <section className="bg-canvas py-8 sm:py-12">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {/* Complete Filter Bar (PDF P04 S1) */}
          <div className="rounded-card border border-border-clinical bg-ice p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy">
                <Filter className="h-3.5 w-3.5 text-teal" strokeWidth={1.5} />
                Filter Specialists
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-teal hover:text-teal-hover"
              >
                Reset All
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {/* Specialty */}
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-navy-muted">
                  Specialty
                </span>
                <select
                  value={specialty}
                  onChange={(e) =>
                    setSpecialty(e.target.value as "All" | ServiceCategory)
                  }
                  className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                  {SPECIALTY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "All" ? "All Specialties" : opt}
                    </option>
                  ))}
                </select>
              </label>

              {/* Clinic Branch */}
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-navy-muted">
                  Clinic Branch
                </span>
                <select
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                  <option value="All">All Branches</option>
                  {CLINIC_BRANCHES.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </label>

              {/* Gender */}
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-navy-muted">
                  Gender
                </span>
                <select
                  value={gender}
                  onChange={(e) =>
                    setGender(e.target.value as "All" | "Female" | "Male")
                  }
                  className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                  <option value="All">Any Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </label>

              {/* Spoken Languages */}
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-navy-muted">
                  Spoken Languages
                </span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                  {LANGUAGE_OPTIONS.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang === "All" ? "All Languages" : lang}
                    </option>
                  ))}
                </select>
              </label>

              {/* Available Today Toggle */}
              <div className="flex items-end">
                <button
                  type="button"
                  role="switch"
                  aria-checked={availableTodayOnly}
                  onClick={() => setAvailableTodayOnly((prev) => !prev)}
                  className={`flex min-h-touch w-full items-center justify-between rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                    availableTodayOnly
                      ? "border-teal bg-mint text-teal"
                      : "border-border-clinical bg-canvas text-navy-muted hover:border-teal/50"
                  }`}
                >
                  <span>Available Today</span>
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-full ${
                      availableTodayOnly ? "bg-emerald" : "bg-border-clinical"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* S2: Doctor Cards Grid */}
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-border-clinical bg-ice p-8 text-center">
              <p className="text-base font-bold text-navy">
                No specialists match the selected filters
              </p>
              <p className="mt-1 text-sm text-navy-muted/80">
                Try broadening your branch, language, or availability filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-4 text-xs font-semibold text-canvas hover:bg-teal-hover"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* S3: Clinic Clinical Board / Accreditation Banner */}
          <section className="rounded-card border border-border-clinical bg-mint p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-teal ring-1 ring-teal/20">
                  <Award className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Clinical Governance &amp; Peer Review (Demo)
                </span>
                <h2 className="text-xl font-bold text-navy sm:text-2xl">
                  Clinical Board Oversight &amp; Sterilization Standards
                </h2>
                <p className="text-sm leading-relaxed text-navy-muted/85">
                  Every specialist profile in this demo workspace follows
                  standardized Class-B autoclave protocols, 3D CBCT diagnostic
                  review, and transparent patient-consented case documentation.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-lg border border-teal/20 bg-canvas px-4 py-2.5 text-xs font-semibold text-navy">
                  <ShieldCheck
                    className="h-4 w-4 text-emerald"
                    strokeWidth={1.5}
                  />
                  <span>Peer-Reviewed Care Protocols</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-teal/20 bg-canvas px-4 py-2.5 text-xs font-semibold text-navy">
                  <ShieldCheck
                    className="h-4 w-4 text-emerald"
                    strokeWidth={1.5}
                  />
                  <span>10-Min Chair Sanitization Buffer</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
