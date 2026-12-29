import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, Star } from "lucide-react";
import { DoctorBioHero } from "@/components/doctors/DoctorBioHero";
import { WeeklySlotCalendar } from "@/components/doctors/WeeklySlotCalendar";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { BLOG_ARTICLES } from "@/data/blog";
import { BEFORE_AFTER_CASES } from "@/data/cases";
import { DEMO_PATIENT_REVIEWS } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";

interface DoctorProfilePageProps {
  params: Promise<{ slug: string }>;
}

const DOCTOR_PORTRAITS: Record<string, string> = {
  "dr-ariful-hassan": "/images/doctors/doctor-1.jpg",
  "dr-nadia-rahman": "/images/doctors/doctor-2.jpg",
  "dr-tariq-mahmud": "/images/doctors/doctor-3.jpg",
  "dr-farhana-kabir": "/images/doctors/doctor-4.jpg",
};

const ARTICLE_IMAGES: Record<string, string> = {
  "how-3d-cbct-improves-implant-safety": "/images/blog/cbct-scan.jpg",
  "clear-aligners-vs-ceramic-braces": "/images/blog/aligners-vs-braces.jpg",
  "post-root-canal-care-checklist": "/images/blog/post-op-care.jpg",
};

export function generateStaticParams() {
  return DOCTORS.map((doctor) => ({
    slug: doctor.slug,
  }));
}

export async function generateMetadata({
  params,
}: DoctorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = DOCTORS.find((item) => item.slug === slug);

  if (!doctor) {
    return {
      title: "Specialist Not Found | Dental Care Platform",
    };
  }

  return {
    title: `${doctor.name} | Dental Care Platform`,
    description: doctor.bio,
  };
}

export default async function DoctorProfilePage({
  params,
}: DoctorProfilePageProps) {
  const { slug } = await params;
  const doctor = DOCTORS.find((item) => item.slug === slug);

  if (!doctor) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      const res = await fetch(
        `${apiUrl}/public/content/doctors/${encodeURIComponent(slug)}`,
        { cache: "no-store" },
      ).catch(() => null);
      if (res?.ok) {
        const json = await res.json();
        const dbDoc = json?.data as {
          id: string;
          name: string;
          avatar: string | null;
          credentials: string | null;
          specialty: string | null;
          licenseNo: string | null;
          yearsExperience: number | null;
          bio: string | null;
          languages: string[];
          dentistBranches: {
            branch: { id: string; name: string; address: string | null; phone: string | null };
          }[];
          beforeAfterCases: {
            id: string;
            title: string;
            diagnosis: string | null;
            treatmentDuration: string | null;
            beforeImageUrl: string;
            afterImageUrl: string;
            consentRefId: string;
            service: { name: string; category: string } | null;
          }[];
        };
        if (dbDoc) {
          return (
            <main className="min-h-screen bg-ice py-12">
              <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
                <section className="rounded-2xl border border-border-clinical bg-canvas p-6 shadow-sm sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    {dbDoc.avatar && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={dbDoc.avatar}
                        alt={dbDoc.name}
                        className="h-36 w-28 rounded-xl object-cover"
                      />
                    )}
                    <div>
                      <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
                        {dbDoc.specialty ?? "Dental Specialist"}
                      </span>
                      <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
                        {dbDoc.name}
                      </h1>
                      {dbDoc.credentials && (
                        <p className="mt-1 text-sm text-navy-muted">{dbDoc.credentials}</p>
                      )}
                      {dbDoc.licenseNo && (
                        <p className="mt-1 text-xs text-navy-muted">
                          Registration: {dbDoc.licenseNo}
                        </p>
                      )}
                      {dbDoc.yearsExperience ? (
                        <p className="mt-1 text-xs text-navy-muted">
                          Experience: {dbDoc.yearsExperience} years
                        </p>
                      ) : null}
                      {dbDoc.languages.length > 0 && (
                        <p className="mt-1 text-xs text-navy-muted">
                          Languages: {dbDoc.languages.join(", ")}
                        </p>
                      )}
                      <Link
                        href="/book"
                        className="mt-4 inline-flex rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                  {dbDoc.bio && (
                    <p className="mt-5 text-sm leading-7 text-navy-muted">{dbDoc.bio}</p>
                  )}
                </section>

                {dbDoc.dentistBranches.length > 0 && (
                  <section className="rounded-2xl border border-border-clinical bg-canvas p-6">
                    <h2 className="text-lg font-bold text-navy">Clinic Branches</h2>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {dbDoc.dentistBranches.map(({ branch }) => (
                        <div
                          key={branch.id}
                          className="rounded-xl border border-border-clinical bg-ice p-4 text-xs"
                        >
                          <p className="font-bold text-navy">{branch.name}</p>
                          {branch.address && (
                            <p className="mt-1 text-navy-muted">{branch.address}</p>
                          )}
                          {branch.phone && (
                            <p className="mt-1 text-navy-muted">{branch.phone}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {dbDoc.beforeAfterCases.length > 0 && (
                  <section className="space-y-4">
                    <h2 className="text-lg font-bold text-navy">
                      Approved Clinical Cases
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2">
                      {dbDoc.beforeAfterCases.map((c) => (
                        <BeforeAfterSlider key={c.id} item={c} />
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </main>
          );
        }
      }
    }
    notFound();
  }

  const portraitSrc =
    DOCTOR_PORTRAITS[doctor.slug] ?? "/images/doctors/doctor-1.jpg";
  const doctorCases = BEFORE_AFTER_CASES.filter(
    (item) => item.doctorSlug === doctor.slug
  );
  const doctorArticles = BLOG_ARTICLES.filter(
    (item) => item.authorDoctorSlug === doctor.slug
  );
  const doctorReviews = DEMO_PATIENT_REVIEWS.filter(
    (item) => item.doctorSlug === doctor.slug
  );

  return (
    <>
      {/* S1: Doctor Hero Bio Card */}
      <DoctorBioHero doctor={doctor} portraitSrc={portraitSrc} />

      <section className="bg-canvas py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* S2: Live Interactive Weekly Slot Calendar */}
          <WeeklySlotCalendar doctor={doctor} />

          {/* S3: Before & After Cases + Published Articles */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <h2 className="text-xl font-bold text-navy sm:text-2xl">
                Illustrative Before &amp; After Cases by {doctor.name}
              </h2>
              {doctorCases.length > 0 ? (
                <div className="grid grid-cols-1 gap-5">
                  {doctorCases.map((item) => (
                    <BeforeAfterSlider key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="rounded-card border border-border-clinical bg-ice p-5 text-sm text-navy-muted">
                  No demo cases assigned to this specialist yet.
                </p>
              )}
            </div>

            <div className="space-y-5 lg:col-span-5">
              <h2 className="text-xl font-bold text-navy sm:text-2xl">
                Published Articles (Demo)
              </h2>
              {doctorArticles.length > 0 ? (
                <div className="space-y-4">
                  {doctorArticles.map((article) => (
                    <article
                      key={article.id}
                      className="overflow-hidden rounded-card border border-border-clinical bg-ice"
                    >
                      <div className="relative aspect-video w-full overflow-hidden border-b border-border-clinical bg-canvas">
                        <Image
                          src={
                            ARTICLE_IMAGES[article.slug] ??
                            "/images/blog/cbct-scan.jpg"
                          }
                          alt={article.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between text-xs text-navy-muted/75">
                          <span className="font-semibold text-sky">
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {article.readTimeMins} min read
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-base font-bold text-navy">
                          {article.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-navy-muted/85">
                          {article.excerpt}
                        </p>
                        <Link
                          href={`/blog?article=${article.slug}`}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:text-teal-hover"
                        >
                          <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Read Full Article →</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="rounded-card border border-border-clinical bg-ice p-5 text-sm text-navy-muted">
                  No demo articles published under this specialist yet.
                </p>
              )}
            </div>
          </div>

          {/* S4: Patient Reviews Specific to This Specialist */}
          <div className="space-y-5 border-t border-border-clinical pt-10">
            <h2 className="text-xl font-bold text-navy sm:text-2xl">
              Specialist Feedback (Demo Data)
            </h2>
            {doctorReviews.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {doctorReviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-card border border-border-clinical bg-ice p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber tabular-nums">
                        <Star
                          className="h-3.5 w-3.5 fill-amber text-amber"
                          strokeWidth={1.5}
                        />
                        {review.demoRating}.0 (Demo)
                      </span>
                      <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                        {review.serviceTag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-navy-muted">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    <div className="mt-3 flex items-center justify-between text-xs text-navy-muted/75">
                      <span className="font-semibold text-navy">
                        {review.authorAlias}
                      </span>
                      <span>{review.dateLabel}</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="rounded-card border border-border-clinical bg-ice p-5 text-sm text-navy-muted">
                No demo feedback entries recorded for this specialist yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
