
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Eye,
    EyeOff,
    Mail,
    Phone,
    ShieldCheck,
} from "lucide-react";

type LoginMethod = "email" | "phone";

export default function LoginForm() {
    const [method, setMethod] = useState<LoginMethod>("email");
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="flex min-h-screen bg-white">
            {/* Image Section */}
            <section className="relative hidden min-h-screen w-1/2 overflow-hidden lg:block">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/images/auth/login.jpg')",
                    }}
                />
                <div className="absolute inset-0 bg-navy/70" />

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

            {/* Login Section */}
            <section className="flex min-h-screen w-full items-center justify-center px-5 py-12 sm:px-8 lg:w-1/2">
                <div className="w-full max-w-md">
                    <div className="mb-10 lg:hidden">
                        <Link href="/" className="text-2xl font-bold text-navy">
                            Dental<span className="text-teal">Care.</span>
                        </Link>
                    </div>

                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-teal">
                            Patient Portal
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-navy">
                            Welcome Back!
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-navy-muted">
                            Sign in to access your dental care account.
                        </p>
                    </div>

                    {/* Login Method Tabs */}
                    <div className="mt-8 grid grid-cols-2 rounded-xl bg-ice p-1">
                        <button
                            type="button"
                            onClick={() => setMethod("email")}
                            className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${method === "email"
                                    ? "bg-white text-navy shadow-sm"
                                    : "text-navy-muted"
                                }`}
                        >
                            <Mail size={16} />
                            Email Login
                        </button>

                        <button
                            type="button"
                            onClick={() => setMethod("phone")}
                            className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${method === "phone"
                                    ? "bg-white text-navy shadow-sm"
                                    : "text-navy-muted"
                                }`}
                        >
                            <Phone size={16} />
                            Phone OTP
                        </button>
                    </div>

                    <form
                        className="mt-7 space-y-5"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        {method === "email" ? (
                            <>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                        className="w-full rounded-xl border border-border-clinical bg-white px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    />
                                </div>

                                <div>
                                    <div className="mb-2 flex items-center justify-between">
                                        <label
                                            htmlFor="password"
                                            className="text-sm font-semibold text-navy"
                                        >
                                            Password
                                        </label>

                                        <Link
                                            href="/forgot-password"
                                            className="text-xs font-semibold text-teal hover:underline"
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>

                                    <div className="relative">
                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            required
                                            className="w-full rounded-xl border border-border-clinical bg-white px-4 py-3.5 pr-12 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-muted"
                                        >
                                            {showPassword ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    Phone Number
                                </label>

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    placeholder="+880 1XXXXXXXXX"
                                    autoComplete="tel"
                                    required
                                    className="w-full rounded-xl border border-border-clinical bg-white px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                />

                                <p className="mt-2 text-xs leading-5 text-navy-muted">
                                    We will send a verification code to your phone.
                                </p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal/90"
                        >
                            {method === "email" ? "Sign In" : "Send OTP"}
                            <ArrowRight size={17} />
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-border-clinical" />
                        <span className="text-xs text-navy-muted">
                            OR CONTINUE WITH
                        </span>
                        <div className="h-px flex-1 bg-border-clinical" />
                    </div>

                    {/* Google Login */}
                    <button
                        type="button"
                        className="flex w-full items-center justify-center gap-3 rounded-xl border border-border-clinical px-5 py-3.5 text-sm font-semibold text-navy transition hover:bg-ice"
                    >
                        <svg viewBox="0 0 48 48" className="h-5 w-5">
                            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.77 7.18l7.73 6C44.42 37.98 46.98 31.9 46.98 24.55Z" />
                            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z" />
                            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.15 1.45-4.9 2.3-8.17 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Guest Booking Lookup */}
                    <div className="mt-6 flex items-start gap-3 rounded-xl bg-mint p-4">
                        <ShieldCheck
                            size={19}
                            className="mt-0.5 shrink-0 text-teal"
                        />
                        <div>
                            <p className="text-sm font-semibold text-navy">
                                Booked as a guest?
                            </p>
                            <Link
                                href="/booking-lookup"
                                className="mt-1 inline-block text-xs font-semibold text-teal hover:underline"
                            >
                                Look up your appointment
                            </Link>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-sm text-navy-muted">
                        Don't have an account?{" "}
                        <Link
                            href="/register"
                            className="font-semibold text-teal hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
