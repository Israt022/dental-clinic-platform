import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function StaffLoginForm() {
    return (
        <section className="relative hidden min-h-screen w-1/2 overflow-hidden lg:block">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/auth/staff-login.jpg')",
                }}
            />

            <div className="absolute inset-0 bg-navy/70" />

            <div className="relative z-10 flex min-h-screen flex-col justify-between p-12 xl:p-16">
                <Link href="/" className="text-2xl font-bold text-white">
                    Dental<span className="text-teal">Care.</span>
                </Link>

                <div className="max-w-lg">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                        <Stethoscope size={30} />
                    </div>

                    <h2 className="mt-7 text-4xl font-bold leading-tight text-white xl:text-5xl">
                        Better Care Begins Behind The Scenes.
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-white/80">
                        A dedicated workspace for clinical professionals
                        to coordinate care, manage appointments and
                        support better patient experiences.
                    </p>
                </div>

                <p className="text-xs text-white/60">
                    © 2026 DentalCare. All rights reserved.
                </p>
            </div>
        </section>
    );
}