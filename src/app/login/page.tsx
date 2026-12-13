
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

import LoginForm from "@/components/auth/ui/LoginForm";
import { FcGoogle } from "react-icons/fc";
type LoginMethod = "email" | "phone";

export default function LoginPage() {
    const [method, setMethod] = useState<LoginMethod>("email");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Future: Login API / OTP authentication logic
    };

    return (
        <main className="flex min-h-screen bg-white">

            {/* Left Side Design */}
            <LoginForm />

            {/* Right Side Login Form */}
            <section className="flex min-h-screen w-full items-center justify-center px-5 py-12 sm:px-8 lg:w-1/2">
                <div className="w-full max-w-md">

                    {/* Mobile Logo */}
                    <div className="mb-10 lg:hidden">
                        <Link href="/" className="text-2xl font-bold text-navy">
                            Dental<span className="text-teal">Care.</span>
                        </Link>
                    </div>

                    {/* Heading */}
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

                    {/* Login Form */}
                    <form className="mt-7 space-y-5" onSubmit={handleSubmit}>

                        {method === "email" ? (
                            <>
                                {/* Email */}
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

                                {/* Password */}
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
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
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
                            /* Phone OTP */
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

                        {/* Submit */}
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
                        <FcGoogle size={20} />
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

                    {/* Register Link */}
                    <p className="mt-8 text-center text-sm text-navy-muted">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/register"
                            className="font-semibold text-teal hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>
                    <p className="mt-5 text-center text-sm text-navy-muted">
                        Are you a clinic professional?{" "}
                        <Link
                            href="/staff-login"
                            className="font-semibold text-teal hover:underline"
                        >
                            Access Staff Portal
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
