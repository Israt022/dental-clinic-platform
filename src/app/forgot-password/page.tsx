
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Mail,
    ShieldCheck,
    CheckCircle2,
} from "lucide-react";

import ForgotPasswordForm from "@/components/auth/ui/ForgotPasswordForm";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL;

            if (!apiUrl) {
                throw new Error("API URL is not configured.");
            }

            const response = await fetch(
                `${apiUrl.replace(/\/$/, "")}/auth/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to send password reset link."
                );
            }

            setIsSubmitted(true);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-white">
            <div className="grid min-h-screen lg:grid-cols-2">

                {/* Form Section */}
                <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-8 lg:translate-x-4">
                    <div className="w-full max-w-md">

                        {/* Back to Login */}
                        <Link
                            href="/login"
                            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-navy-muted transition-colors hover:text-teal"
                        >
                            <ArrowLeft size={17} />
                            Back to login
                        </Link>

                        {/* Heading */}
                        <div className="mb-8">
                            <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-mint text-teal">
                                <ShieldCheck size={25} />
                            </div>

                            <p className="mb-2 text-sm font-semibold text-teal">
                                ACCOUNT RECOVERY
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                                Forgot password?
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-navy-muted">
                                No worries. Enter your registered email
                                address and we&apos;ll send you a password
                                reset link.
                            </p>
                        </div>

                        {!isSubmitted ? (
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >
                                {/* Email Input */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-muted"
                                        />

                                        <input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(event) =>
                                                setEmail(event.target.value)
                                            }
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                            disabled={isLoading}
                                            className="h-12 w-full rounded-xl border border-border-clinical bg-white pl-11 pr-4 text-sm text-navy outline-none transition-colors placeholder:text-navy-muted/60 focus:border-teal disabled:opacity-60"
                                        />
                                    </div>
                                </div>

                                {/* Error Message */}
                                {error && (
                                    <p
                                        role="alert"
                                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                                    >
                                        {error}
                                    </p>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isLoading || !email.trim()}
                                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isLoading
                                        ? "Sending reset link..."
                                        : "Send reset link"}

                                    {!isLoading && <ArrowRight size={17} />}
                                </button>
                            </form>
                        ) : (
                            /* Success State */
                            <div className="space-y-6">
                                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                                    <div className="mb-3 flex items-center gap-2 text-emerald-700">
                                        <CheckCircle2 size={21} />

                                        <p className="text-sm font-semibold">
                                            Check your email
                                        </p>
                                    </div>

                                    <p className="text-sm leading-6 text-navy-muted">
                                        If an account exists with this email
                                        address, a password reset link has
                                        been sent.
                                    </p>

                                    <p className="mt-3 break-all text-sm font-semibold text-navy">
                                        {email}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setEmail("");
                                    }}
                                    className="w-full text-center text-sm font-semibold text-teal hover:underline"
                                >
                                    Try another email
                                </button>
                            </div>
                        )}

                        {/* Login Link */}
                        <p className="mt-8 text-center text-sm text-navy-muted">
                            Remember your password?{" "}
                            <Link
                                href="/login"
                                className="font-semibold text-teal hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </section>

                {/* Right Side Design */}
                <ForgotPasswordForm />

            </div>
        </main>
    );
}
