"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldCheck,
    X,
} from "lucide-react";

import ResetPasswordForm from "@/components/auth/ui/ResetPasswordForm";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
    const router = useRouter();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isRecoveryReady, setIsRecoveryReady] = useState(false);

    useEffect(() => {
        const verifyRecoverySession = async () => {
            const isRecoveryFlow =
                sessionStorage.getItem("passwordRecoveryPending") === "true";

            const { data, error } = await supabase.auth.getSession();

            if (!isRecoveryFlow || error || !data.session) {
                sessionStorage.removeItem("passwordRecoveryPending");
                router.replace("/forgot-password");
                return;
            }

            setIsRecoveryReady(true);
        };

        verifyRecoverySession();
    }, [router]);

    // Password Requirements
    const requirements = [
        {
            label: "At least 8 characters",
            valid: password.length >= 8,
        },
        {
            label: "One uppercase letter",
            valid: /[A-Z]/.test(password),
        },
        {
            label: "One lowercase letter",
            valid: /[a-z]/.test(password),
        },
        {
            label: "One number",
            valid: /\d/.test(password),
        },
        {
            label: "One special character",
            valid: /[^A-Za-z0-9]/.test(password),
        },
    ];

    const isPasswordValid = requirements.every((item) => item.valid);

    const passwordsMatch =
        confirmPassword.length > 0 && password === confirmPassword;


    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError("");

        if (!isPasswordValid) {
            setError("Please meet all password requirements.");
            return;
        }

        if (!passwordsMatch) {
            setError("Passwords do not match.");
            return;
        }

        setIsLoading(true);

        try {
            const { data: sessionData, error: sessionError } =
                await supabase.auth.getSession();

            if (sessionError || !sessionData.session) {
                throw new Error(
                    "Your password reset session is invalid or expired. Please request a new reset link."
                );
            }

            // Update password using the current Supabase session.
            const { error: updateError } =
                await supabase.auth.updateUser({ password });

            if (updateError) {
                throw new Error(updateError.message);
            }

            // Revoke all sessions across devices.
            const { error: signOutError } =
                await supabase.auth.signOut({ scope: "global" });

            if (signOutError) {
                throw new Error(
                    "Password changed, but global sign-out failed. Please contact support."
                );
            }

            sessionStorage.removeItem("passwordRecoveryPending");

            router.replace("/login?password-reset=success");
            router.refresh();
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
                <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-16">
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
                                <LockKeyhole size={24} />
                            </div>

                            <p className="mb-2 text-sm font-semibold text-teal">
                                ACCOUNT SECURITY
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                                Create new password
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-navy-muted">
                                Choose a strong password that you haven&apos;t
                                used before.
                            </p>
                        </div>

                        {/* Reset Password Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* New Password */}
                            <div>
                                <label
                                    htmlFor="new-password"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    New password
                                </label>

                                <div className="relative">
                                    <input
                                        id="new-password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(event) =>
                                            setPassword(event.target.value)
                                        }
                                        placeholder="Enter new password"
                                        autoComplete="new-password"
                                        required
                                        className="h-12 w-full rounded-xl border border-border-clinical bg-white px-4 pr-12 text-sm text-navy outline-none transition-colors placeholder:text-navy-muted/60 focus:border-teal"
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
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-muted hover:text-teal"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Password Requirements */}
                            <div className="rounded-xl border border-border-clinical bg-ice p-4">
                                <p className="mb-3 text-sm font-semibold text-navy">
                                    Password requirements
                                </p>

                                <div className="grid gap-2 sm:grid-cols-2">
                                    {requirements.map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex items-center gap-2"
                                        >
                                            {item.valid ? (
                                                <Check
                                                    size={15}
                                                    className="shrink-0 text-teal"
                                                />
                                            ) : (
                                                <X
                                                    size={15}
                                                    className="shrink-0 text-navy-muted/60"
                                                />
                                            )}

                                            <span
                                                className={`text-xs ${item.valid
                                                    ? "text-teal"
                                                    : "text-navy-muted"
                                                    }`}
                                            >
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label
                                    htmlFor="confirm-password"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    Confirm new password
                                </label>

                                <div className="relative">
                                    <input
                                        id="confirm-password"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={confirmPassword}
                                        onChange={(event) =>
                                            setConfirmPassword(event.target.value)
                                        }
                                        placeholder="Re-enter new password"
                                        autoComplete="new-password"
                                        required
                                        className="h-12 w-full rounded-xl border border-border-clinical bg-white px-4 pr-12 text-sm text-navy outline-none transition-colors placeholder:text-navy-muted/60 focus:border-teal"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                        aria-label={
                                            showConfirmPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-muted hover:text-teal"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>

                                {confirmPassword.length > 0 && (
                                    <p
                                        className={`mt-2 text-xs ${passwordsMatch
                                            ? "text-teal"
                                            : "text-red-500"
                                            }`}
                                    >
                                        {passwordsMatch
                                            ? "Passwords match."
                                            : "Passwords do not match."}
                                    </p>
                                )}
                            </div>
                            {error && (
                                <div
                                    role="alert"
                                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                                >
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={
                                    !isRecoveryReady ||
                                    !isPasswordValid ||
                                    !passwordsMatch ||
                                    isLoading
                                }
                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isLoading ? "Resetting password..." : "Reset password"}
                                {!isLoading && <ArrowRight size={17} />}
                            </button>
                        </form>

                        {/* Security Notice */}
                        <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-navy-muted">
                            <ShieldCheck size={15} className="text-teal" />
                            Your account security is our priority.
                        </p>
                    </div>
                </section>

                {/* Right Side Design */}
                <ResetPasswordForm />

            </div>
        </main>
    );
}
