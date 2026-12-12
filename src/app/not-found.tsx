
import Link from "next/link";
import { ArrowLeft, ArrowRight, Home, Search, Stethoscope } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-ice px-4 py-16">
            <div className="w-full max-w-2xl text-center">

                {/* Illustration */}
                <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-mint sm:h-56 sm:w-56">
                    <div className="absolute inset-4 rounded-full border border-teal/20" />

                    <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-canvas shadow-sm sm:h-32 sm:w-32">
                        <Stethoscope
                            size={58}
                            strokeWidth={1.3}
                            className="text-teal"
                        />
                    </div>

                    <span className="absolute -right-1 top-8 flex h-12 w-12 items-center justify-center rounded-full border-4 border-ice bg-teal text-xl font-bold text-white">
                        ?
                    </span>

                    <span className="absolute -bottom-1 left-5 rounded-full border-4 border-ice bg-canvas px-3 py-1 text-xs font-bold text-teal">
                        404
                    </span>
                </div>

                {/* Content */}
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">
                    Page Not Found
                </span>

                <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-navy sm:text-7xl">
                    Oops!
                </h1>

                <h2 className="mt-3 text-xl font-bold text-navy sm:text-2xl">
                    This page seems to be missing.
                </h2>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-navy-muted">
                    The page you are looking for may have been moved,
                    removed, or is temporarily unavailable.
                    Let's help you find your way back.
                </p>

                {/* Actions */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-6 text-sm font-semibold text-white transition hover:bg-teal-hover"
                    >
                        <Home size={17} />
                        Back to Homepage
                        <ArrowRight size={16} />
                    </Link>

                    <Link
                        href="/book"
                        className="inline-flex min-h-touch items-center justify-center gap-2 rounded-lg border border-border-clinical bg-canvas px-6 text-sm font-semibold text-navy transition hover:border-teal hover:text-teal"
                    >
                        <Search size={17} />
                        Book a Consultation
                    </Link>
                </div>

                {/* Bottom Note */}
                <div className="mt-12 border-t border-border-clinical pt-6">
                    <p className="text-xs text-navy-muted">
                        Need assistance? Our dental care team is here to help.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-teal hover:text-teal-hover"
                    >
                        Contact Us
                        <ArrowRight size={13} />
                    </Link>
                </div>
            </div>
        </main>
    );
}
