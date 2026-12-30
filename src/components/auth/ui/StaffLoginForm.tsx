
import Link from "next/link";
import Image from "next/image";
import { Activity, ShieldCheck, Stethoscope } from "lucide-react";

export default function StaffLoginForm() {
    return (
        <section className="relative hidden min-h-screen overflow-hidden bg-navy lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:px-8 lg:py-8 xl:px-10 xl:py-9">
            {/* Background Image */}
            <Image
                src="/images/auth/staff-login.png"
                alt="Modern empty dental clinic interior"
                fill
                priority
                sizes="50vw"
                className="object-cover opacity-35"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-navy/35" />
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-teal/20 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky/15 blur-2xl" />

            {/* Header */}
            <div className="relative z-10 flex w-full max-w-lg items-center justify-between gap-3">
                <Link
                    href="/"
                    className="shrink-0 text-xl font-bold text-white xl:text-2xl"
                >
                    Dental<span className="text-teal">Care.</span>
                </Link>

                <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-teal-200">
                    MFA Protected
                </span>
            </div>

            {/* Main Content */}
            <div className="relative z-10 my-5 w-full max-w-sm">
                <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-teal-300 backdrop-blur-xs">
                    <Stethoscope size={21} />
                </div>

                <h2 className="text-2xl font-bold leading-tight text-white xl:text-3xl">
                    Better Care Begins Behind The Scenes.
                </h2>

                <p className="mt-3 text-xs leading-5 text-white/80 xl:text-sm xl:leading-6">
                    A dedicated workspace for dentists, receptionists, and
                    clinic administrators to coordinate chairside care safely.
                </p>

                {/* Feature Cards */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-xs">
                        <Activity className="mb-2 h-4 w-4 text-teal-300" />

                        <p className="text-xs font-bold text-white">
                            Live Schedule
                        </p>

                        <p className="mt-1 text-[10px] leading-4 text-white/70">
                            Chairside queue &amp; Odontogram
                        </p>
                    </div>

                    <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-xs">
                        <ShieldCheck className="mb-2 h-4 w-4 text-teal-300" />

                        <p className="text-xs font-bold text-white">
                            TOTP MFA
                        </p>

                        <p className="mt-1 text-[10px] leading-4 text-white/70">
                            Role-based clinical access
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <p className="relative z-10 text-[10px] text-white/60 xl:text-xs">
                © 2026 DentalCare. All rights reserved.
            </p>
        </section>
    );
}
