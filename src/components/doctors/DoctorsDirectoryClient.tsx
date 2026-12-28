
"use client";

import { useEffect, useMemo, useState } from "react";
import { Award, Filter, ShieldCheck } from "lucide-react";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { PageHeader } from "@/components/shared/PageHeader";
import {
  getPublicDentists,
  type PublicDentist,
} from "@/services/cmsContent";

export function DoctorsDirectoryClient() {
  const [doctors, setDoctors] = useState<PublicDentist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [specialty, setSpecialty] = useState("All");
  const [branchId, setBranchId] = useState("All");
  const [language, setLanguage] = useState("All");

  useEffect(() => {
    let isMounted = true;

    async function loadDoctors() {
      try {
        setLoading(true);
        setError("");

        const data = await getPublicDentists();

        if (isMounted) {
          setDoctors(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load dental specialists.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDoctors();

    return () => {
      isMounted = false;
    };
  }, []);

  // Build filter options from actual CMS data.
  const specialtyOptions = useMemo(
    () =>
      Array.from(
        new Set(
          doctors
            .map((doctor) => doctor.specialty?.trim())
            .filter((value): value is string => Boolean(value)),
        ),
      ).sort(),
    [doctors],
  );

  const branchOptions = useMemo(() => {
    const branches = new Map<string, string>();

    doctors.forEach((doctor) => {
      (doctor.dentistBranches ?? []).forEach((item) => {
        const branch = item?.branch;

        if (branch?.id && branch?.name) {
          branches.set(branch.id, branch.name);
        }
      });
    });

    return Array.from(branches, ([id, name]) => ({ id, name })).sort(
      (a, b) => a.name.localeCompare(b.name),
    );
  }, [doctors]);

  const languageOptions = useMemo(
    () =>
      Array.from(
        new Set(
          doctors.flatMap((doctor) =>
            Array.isArray(doctor.languages) ? doctor.languages : [],
          ),
        ),
      ).sort(),
    [doctors],
  );

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      if (specialty !== "All" && doctor.specialty !== specialty) {
        return false;
      }

      if (
        branchId !== "All" &&
        !(doctor.dentistBranches ?? []).some(
          (item) => item?.branch?.id === branchId,
        )
      ) {
        return false;
      }

      if (
        language !== "All" &&
        !(doctor.languages ?? []).includes(language)
      ) {
        return false;
      }

      return true;
    });
  }, [doctors, specialty, branchId, language]);

  function resetFilters() {
    setSpecialty("All");
    setBranchId("All");
    setLanguage("All");
  }

  const hasActiveFilters =
    specialty !== "All" || branchId !== "All" || language !== "All";

  return (
    <>
      <PageHeader
        badge="Our Dental Team"
        title="Meet Our Dental Specialists"
        description="Explore our dental specialists, their professional experience, areas of expertise, and clinic locations."
        breadcrumbs={[{ label: "Doctors" }]}
      />

      <section className="bg-canvas py-8 sm:py-12">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="rounded-card border border-border-clinical bg-ice p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy">
                <Filter
                  className="h-3.5 w-3.5 text-teal"
                  strokeWidth={1.5}
                />
                Filter Specialists
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-teal hover:text-teal-hover"
                >
                  Reset All
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {/* Specialty */}
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-navy-muted">
                  Specialty
                </span>

                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                  <option value="All">All Specialties</option>

                  {specialtyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              {/* Branch */}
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

                  {branchOptions.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </label>

              {/* Language */}
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-navy-muted">
                  Spoken Languages
                </span>

                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="min-h-touch w-full rounded-lg border border-border-clinical bg-canvas px-3 text-sm text-navy outline-none focus:border-teal"
                >
                  <option value="All">All Languages</option>

                  {languageOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse overflow-hidden rounded-xl border border-border-clinical bg-ice"
                >
                  <div className="aspect-[5/4] bg-border-clinical/50" />
                  <div className="space-y-3 p-4">
                    <div className="h-3 w-1/3 rounded bg-border-clinical/70" />
                    <div className="h-5 w-2/3 rounded bg-border-clinical/70" />
                    <div className="h-3 w-full rounded bg-border-clinical/70" />
                    <div className="h-3 w-4/5 rounded bg-border-clinical/70" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-card border border-red-200 bg-red-50 p-8 text-center">
              <p className="text-base font-bold text-red-700">
                Unable to load specialists
              </p>
              <p className="mt-2 text-sm text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-4 text-xs font-semibold text-white hover:bg-teal-hover"
              >
                Try Again
              </button>
            </div>
          ) : filteredDoctors.length > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-navy-muted">
                  Showing{" "}
                  <span className="font-semibold text-navy">
                    {filteredDoctors.length}
                  </span>{" "}
                  {filteredDoctors.length === 1
                    ? "specialist"
                    : "specialists"}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-card border border-border-clinical bg-ice p-8 text-center">
              <p className="text-base font-bold text-navy">
                {doctors.length === 0
                  ? "No public specialists available yet"
                  : "No specialists match the selected filters"}
              </p>

              <p className="mt-1 text-sm text-navy-muted/80">
                {doctors.length === 0
                  ? "Public dentist profiles will appear here when they are published by the clinic."
                  : "Try changing your specialty, branch, or language filters."}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex min-h-touch items-center justify-center rounded-lg bg-teal px-4 text-xs font-semibold text-white hover:bg-teal-hover"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* Clinic Information */}
          <section className="rounded-card border border-border-clinical bg-mint p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-teal ring-1 ring-teal/20">
                  <Award className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Our Care Commitment
                </span>

                <h2 className="text-xl font-bold text-navy sm:text-2xl">
                  Professional Dental Care
                </h2>

                <p className="text-sm leading-relaxed text-navy-muted/85">
                  Explore our published dentist profiles to learn about their
                  professional backgrounds, specialties, and available clinic
                  locations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-lg border border-teal/20 bg-canvas px-4 py-2.5 text-xs font-semibold text-navy">
                  <ShieldCheck
                    className="h-4 w-4 text-emerald"
                    strokeWidth={1.5}
                  />
                  <span>Professional Profiles</span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-lg border border-teal/20 bg-canvas px-4 py-2.5 text-xs font-semibold text-navy">
                  <ShieldCheck
                    className="h-4 w-4 text-emerald"
                    strokeWidth={1.5}
                  />
                  <span>Clinic Locations</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
