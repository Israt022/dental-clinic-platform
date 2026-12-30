import Link from "next/link";
import Image from "next/image";
import { ClipboardCheck, HeartPulse, Sparkles } from "lucide-react";

export default function RegisterForm() {
    return (
        <section className="relative hidden overflow-hidden bg-navy lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:pl-10 lg:pr-10 lg:py-10 xl:pr-12 xl:py-12">
            <Image
                src="/images/auth/register.png"
                alt="Modern dental clinic onboarding"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-35"
            />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/20 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sky/15 blur-2xl" />

            <div className="relative z-10 flex w-full max-w-md items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-white">
                    Dental<span className="text-teal">Care.</span>
                </Link>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-200">
                    New Patient
                </span>
            </div>

            <div className="relative z-10 my-8 w-full max-w-md">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/15 px-3.5 py-1.5 text-xs font-semibold text-teal-200">
                    <Sparkles size={14} />
                    Start Your Journey
                </div>

                <h2 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
                    Your Dental Health Deserves Personal Care.
                </h2>

                <p className="mt-4 text-sm leading-6 text-white/80">
                    Create your patient profile and complete your digital
                    medical intake once for smoother, safer clinic visits.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
                        <ClipboardCheck className="mb-2 h-5 w-5 text-teal-300" />
                        <p className="text-xs font-bold text-white">Digital Intake</p>
                        <p className="mt-0.5 text-[11px] text-white/70">
                            Skip paper forms at reception
                        </p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
                        <HeartPulse className="mb-2 h-5 w-5 text-teal-300" />
                        <p className="text-xs font-bold text-white">Allergy Alerts</p>
                        <p className="mt-0.5 text-[11px] text-white/70">
                            Keeps your dentist informed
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
