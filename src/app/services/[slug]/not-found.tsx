import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function ServiceNotFound() {
  return (
    <section className="bg-ice py-16 sm:py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-canvas text-crimson ring-1 ring-border-clinical">
          <SearchX className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <h1 className="mt-5 text-2xl font-bold text-navy sm:text-3xl">
          Treatment Not Found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-navy-muted/85">
          The requested dental treatment slug does not match our demo directory.
          Please browse all available procedures or start a general exam booking.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back to Treatments</span>
          </Link>
          <Link
            href="/book"
            className="inline-flex min-h-touch items-center rounded-lg border border-border-clinical bg-canvas px-4 text-sm font-semibold text-navy hover:border-teal hover:text-teal"
          >
            Book General Exam
          </Link>
        </div>
      </div>
    </section>
  );
}
