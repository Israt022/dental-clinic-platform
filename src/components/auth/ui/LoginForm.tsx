import Link from "next/link";

export default function LoginForm() {
    return (
        <section className="relative hidden min-h-screen w-1/2 overflow-hidden lg:block">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/auth/login.jpg')",
                }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-navy/70" />

            {/* Content */}
            <div className="relative z-10 flex min-h-screen flex-col justify-between p-12 xl:p-16">
                <Link href="/" className="text-2xl font-bold text-white">
                    Dental<span className="text-teal">Care.</span>
                </Link>

                <div className="max-w-lg">
                    <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
                        Your Smile Matters
                    </span>

                    <h1 className="mt-7 text-4xl font-bold leading-tight text-white xl:text-5xl">
                        A Healthier Smile Starts With Better Care.
                    </h1>

                    <p className="mt-5 text-sm leading-7 text-white/80">
                        Access your appointments, manage your dental care,
                        and stay connected with your clinic.
                    </p>
                </div>

                <p className="text-xs text-white/60">
                    © 2026 DentalCare. All rights reserved.
                </p>
            </div>
        </section>
    );
}
