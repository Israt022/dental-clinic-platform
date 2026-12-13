
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldCheck,
    Stethoscope,
} from "lucide-react";

export default function StaffLoginForm() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="flex min-h-screen bg-white">
            {/* Login Form */}
            <section className="flex w-full items-center justify-center px-5 py-12 sm:px-8 lg:min-h-screen lg:w-1/2">
                <div className="w-full max-w-md">
                    <Link
                        href="/"
                        className="mb-10 inline-block text-2xl font-bold text-navy lg:hidden"
                    >
                        Dental<span className="text-teal">Care.</span>
                    </Link>

                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-teal">
                            Clinical Staff Portal
                        </span>

                        <h1 className="mt-3 text-3xl font-bold text-navy">
                            Staff Sign In
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-navy-muted">
                            Secure access for dentists, receptionists and clinic administrators.
                        </p>
                    </div>

                    {/* Security Notice */}
                    <div className="mt-7 flex items-start gap-3 rounded-xl border border-teal/20 bg-mint p-4">
                        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal" />
                        <div>
                            <p className="text-sm font-semibold text-navy">
                                Protected Clinical Access
                            </p>
                            <p className="mt-1 text-xs leading-5 text-navy-muted">
                                Multi-factor authentication is required to access
                                confidential patient records and clinical tools.
                            </p>
                        </div>
                    </div>

                    <form
                        className="mt-8 space-y-5"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="staffEmail"
                                className="mb-2 block text-sm font-semibold text-navy"
                            >
                                Work Email Address
                            </label>
                            <input
                                id="staffEmail"
                                name="email"
                                type="email"
                                placeholder="name@clinic.com"
                                autoComplete="username"
                                required
                                className="w-full rounded-xl border border-border-clinical px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="staffPassword"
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
                                    id="staffPassword"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-xl border border-border-clinical px-4 py-3.5 pr-12 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-muted"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* MFA */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="mfaCode"
                                    className="text-sm font-semibold text-navy"
                                >
                                    Authenticator Verification Code
                                </label>

                                <span className="text-xs font-semibold text-teal">
                                    2FA Enabled
                                </span>
                            </div>

                            <input
                                id="mfaCode"
                                name="mfaCode"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                pattern="[0-9]{6}"
                                placeholder="000000"
                                required
                                className="w-full rounded-xl border border-border-clinical px-4 py-4 text-center text-xl font-bold tracking-[0.6em] text-navy outline-none transition placeholder:tracking-[0.6em] placeholder:text-navy-muted/40 focus:border-teal focus:ring-2 focus:ring-teal/10"
                            />

                            <p className="mt-2 text-xs leading-5 text-navy-muted">
                                Enter the 6-digit code from your authenticator app.
                            </p>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal/90"
                        >
                            Secure Sign In
                            <ArrowRight size={17} />
                        </button>
                    </form>

                    {/* Footer Security */}
                    <div className="mt-7 flex items-center justify-center gap-2 text-center">
                        <LockKeyhole size={14} className="text-navy-muted" />
                        <p className="text-xs text-navy-muted">
                            Secure clinical access. Authorized staff only.
                        </p>
                    </div>

                    <p className="mt-8 text-center text-sm text-navy-muted">
                        Patient looking to sign in?{" "}
                        <Link
                            href="/login"
                            className="font-semibold text-teal hover:underline"
                        >
                            Patient Login
                        </Link>
                    </p>
                </div>
            </section>

            {/* Image Section */}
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
        </main>
    );
}
