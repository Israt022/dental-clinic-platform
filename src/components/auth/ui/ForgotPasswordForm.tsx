import Image from "next/image";
import { LockKeyhole, MailCheck, ShieldCheck } from "lucide-react";

export default function ForgotPasswordForm() {
    return (
        <section className="relative hidden overflow-hidden bg-navy lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-12">
            <Image
                src="/images/auth/login.png"
                alt="Dental care and patient support"
                fill
                priority
                className="object-cover opacity-35"
            />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/20 blur-2xl" />

            <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-200">
                    Account Recovery
                </span>
            </div>

            <div className="relative z-10 my-8 max-w-md">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-teal-300 backdrop-blur-xs">
                    <ShieldCheck size={24} />
                </div>

                <h2 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
                    Your health account deserves secure access.
                </h2>

                <p className="mt-4 text-sm leading-6 text-white/80">
                    We verify every reset request via email to safeguard your
                    personal health records and dental history.
                </p>

                <div className="mt-7 space-y-2.5">
                    <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs text-white backdrop-blur-xs">
                        <MailCheck className="h-4 w-4 shrink-0 text-teal-300" />
                        <span>Time-limited secure password reset link</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs text-white backdrop-blur-xs">
                        <LockKeyhole className="h-4 w-4 shrink-0 text-teal-300" />
                        <span>Protected clinical &amp; billing records</span>
                    </div>
                </div>
            </div>

            <p className="relative z-10 text-xs text-white/60">
                © 2026 DentalCare. All rights reserved.
            </p>
        </section>
    );
}
