import Link from "next/link";
import Image from "next/image";
import { CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";

export default function LoginForm() {
    return (
        <section className="relative hidden overflow-hidden bg-navy lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10 lg:py-10 xl:pr-12 xl:py-12">
            <Image
                src="/images/auth/login.png"
                alt="Dental clinic patient care"
                fill
                priority
                sizes="(max-width: 1023px) 0px, 50vw"
                className="object-cover opacity-35"
            />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/20 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sky/15 blur-2xl" />

            <div className="relative z-10 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-white">
                    Dental<span className="text-teal">Care.</span>
                </Link>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-200">
                    Patient Portal
                </span>
            </div>

            <div className="relative z-10 my-8 max-w-md">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/15 px-3.5 py-1.5 text-xs font-semibold text-teal-200">
                    <Sparkles size={14} />
                    Your Smile Matters
                </div>

                <h1 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
                    A Healthier Smile Starts With Better Care.
                </h1>

                <p className="mt-4 text-sm leading-6 text-white/80">
                    Access your upcoming visits, digital dental records,
                    prescriptions, and treatment progress in one secure place.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
                        <CalendarCheck className="mb-2 h-5 w-5 text-teal-300" />
                        <p className="text-xs font-bold text-white">Live Booking</p>
                        <p className="mt-0.5 text-[11px] text-white/70">
                            Reschedule or check in anytime
                        </p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
                        <ShieldCheck className="mb-2 h-5 w-5 text-teal-300" />
                        <p className="text-xs font-bold text-white">Private Records</p>
                        <p className="mt-0.5 text-[11px] text-white/70">
                            Encrypted X-rays &amp; Rx PDFs
                        </p>
                    </div>
                </div>
            </div>

            <p className="relative z-10 text-xs text-white/60">
                © 2026 DentalCare. All rights reserved.
            </p>
        </section>
    );
}
