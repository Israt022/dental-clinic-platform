
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Mail,
    Phone,
    ShieldCheck,
} from "lucide-react";

import ForgotPasswordForm from "@/components/auth/ui/ForgotPasswordForm";

type Method = "email" | "phone";

export default function ForgotPasswordPage() {
    const router = useRouter();

    const [method, setMethod] = useState<Method>("email");
    const [contact, setContact] = useState("");
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);

    const handleSendCode = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Future: Send verification OTP through backend API.
        setOtpSent(true);
    };

    const handleVerify = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (otp.length === 6) {
            // Future: Verify OTP through backend API.
            router.push("/reset-password");
        }
    };

    const handleMethodChange = (newMethod: Method) => {
        setMethod(newMethod);
        setContact("");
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
                                <ShieldCheck size={25} />
                            </div>

                            <p className="mb-2 text-sm font-semibold text-teal">
                                ACCOUNT RECOVERY
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                                Forgot password?
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-navy-muted">
                                No worries. Enter your registered email or phone
                                number and we&apos;ll help you recover your account.
                            </p>
                        </div>

                        {!otpSent ? (
                            <form onSubmit={handleSendCode} className="space-y-6">

                                {/* Verification Method */}
                                <div>
                                    <label className="mb-3 block text-sm font-semibold text-navy">
                                        Choose verification method
                                    </label>

                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => handleMethodChange("email")}
                                            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${method === "email"
                                                    ? "border-teal bg-mint text-teal"
                                                    : "border-border-clinical text-navy-muted hover:border-teal"
                                                }`}
                                        >
                                            <Mail size={17} />
                                            Email
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleMethodChange("phone")}
                                            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${method === "phone"
                                                    ? "border-teal bg-mint text-teal"
                                                    : "border-border-clinical text-navy-muted hover:border-teal"
                                                }`}
                                        >
                                            <Phone size={17} />
                                            Phone
                                        </button>
                                    </div>
                                </div>

                                {/* Contact Input */}
                                <div>
                                    <label
                                        htmlFor="contact"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        {method === "email"
                                            ? "Email address"
                                            : "Phone number"}
                                    </label>

                                    <input
                                        id="contact"
                                        type={method === "email" ? "email" : "tel"}
                                        value={contact}
                                        onChange={(event) =>
                                            setContact(event.target.value)
                                        }
                                        placeholder={
                                            method === "email"
                                                ? "you@example.com"
                                                : "+880 1XXXXXXXXX"
                                        }
                                        required
                                        className="h-12 w-full rounded-xl border border-border-clinical bg-white px-4 text-sm text-navy outline-none transition-colors placeholder:text-navy-muted/60 focus:border-teal"
                                    />
                                </div>

                                {/* Send Code */}
                                <button
                                    type="submit"
                                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal/90"
                                >
                                    Send verification code
                                    <ArrowRight size={17} />
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleVerify} className="space-y-6">

                                {/* OTP Sent Information */}
                                <div className="rounded-xl border border-border-clinical bg-ice p-4">
                                    <p className="text-sm text-navy-muted">
                                        Verification code sent to:
                                    </p>

                                    <p className="mt-1 break-all text-sm font-semibold text-navy">
                                        {contact}
                                    </p>
                                </div>

                                {/* OTP Input */}
                                <div>
                                    <label
                                        htmlFor="otp"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        6-digit verification code
                                    </label>

                                    <input
                                        id="otp"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        maxLength={6}
                                        pattern="[0-9]{6}"
                                        value={otp}
                                        onChange={(event) =>
                                            setOtp(
                                                event.target.value
                                                    .replace(/\D/g, "")
                                                    .slice(0, 6)
                                            )
                                        }
                                        placeholder="000000"
                                        required
                                        className="h-14 w-full rounded-xl border border-border-clinical bg-white px-4 text-center text-xl font-bold tracking-[0.5em] text-navy outline-none transition-colors placeholder:text-navy-muted/40 focus:border-teal"
                                    />
                                </div>

                                {/* Verify */}
                                <button
                                    type="submit"
                                    disabled={otp.length !== 6}
                                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Verify & Continue
                                    <ArrowRight size={17} />
                                </button>

                                {/* Change Contact */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setOtpSent(false);
                                        setOtp("");
                                    }}
                                    className="w-full text-center text-sm font-semibold text-teal hover:underline"
                                >
                                    Change {method === "email" ? "email" : "phone number"}
                                </button>
                            </form>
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
