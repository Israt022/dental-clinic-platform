
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldCheck,
} from "lucide-react";
import StaffLoginForm from "@/components/auth/ui/StaffLoginForm";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type LoginStep = "credentials" | "setup" | "challenge" | "success";

type StaffSession = {
    access_token: string;
    refresh_token: string;
};

export default function StaffLoginPage() {
    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mfaCode, setMfaCode] = useState("");

    const [step, setStep] = useState<LoginStep>("credentials");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const [accessToken, setAccessToken] = useState("");
    const [factorId, setFactorId] = useState("");
    const [challengeId, setChallengeId] = useState("");

    const [qrCode, setQrCode] = useState("");
    const [secret, setSecret] = useState("");

    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const router = useRouter();
    const [staffRole, setStaffRole] = useState("");

    const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setSuccessMessage("");
        setIsLoading(true);

        try {
            if (!API_URL) {
                throw new Error("API configuration is missing.");
            }

            const response = await fetch(`${API_URL}/auth/staff/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Staff login failed.");
            }

            const session = result.data?.session as StaffSession | undefined;

            const role = result.data?.user?.role;

            if (!["ClinicAdmin", "Dentist", "Receptionist"].includes(role)) {
                throw new Error("Invalid staff role.");
            }

            setStaffRole(role);

            if (!session?.access_token) {
                throw new Error("Login session was not returned.");
            }

            setAccessToken(session.access_token);

            if (result.mfaSetupRequired) {
                const enrollResponse = await fetch(
                    `${API_URL}/auth/staff/mfa/enroll`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${session.access_token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                const enrollResult = await enrollResponse.json();

                if (!enrollResponse.ok || !enrollResult.success) {
                    throw new Error(
                        enrollResult.message || "Could not set up MFA."
                    );
                }

                setFactorId(enrollResult.data.factorId);
                setQrCode(enrollResult.data.qrCode);
                setSecret(enrollResult.data.secret);
                setStep("setup");

                return;
            }

            if (result.mfaRequired) {
                setFactorId(result.data.factorId);
                setChallengeId(result.data.challengeId);
                setStep("challenge");

                return;
            }

            throw new Error("Unexpected staff login response.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyMfa = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setSuccessMessage("");

        if (!/^\d{6}$/.test(mfaCode)) {
            setError("Please enter a valid 6-digit authenticator code.");
            return;
        }

        setIsLoading(true);

        try {
            if (!API_URL || !accessToken || !factorId) {
                throw new Error("Your login session has expired. Please sign in again.");
            }

            const response = await fetch(
                `${API_URL}/auth/staff/mfa/verify`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        factorId,
                        ...(challengeId ? { challengeId } : {}),
                        code: mfaCode,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "MFA verification failed."
                );
            }

            const { accessToken: verifiedAccessToken, refreshToken } =
                result.data;

            if (!verifiedAccessToken || !refreshToken) {
                throw new Error("Verified session was not returned.");
            }

            const { error: sessionError } = await supabase.auth.setSession({
                access_token: verifiedAccessToken,
                refresh_token: refreshToken,
            });

            if (sessionError) {
                throw new Error(sessionError.message);
            }

            setMfaCode("");

            const dashboardRoutes: Record<string, string> = {
                ClinicAdmin: "/admin/overview",
                Dentist: "/doctor/schedule",
                Receptionist: "/admin/calendar",
            };

            const dashboardRoute = dashboardRoutes[staffRole];

            if (!dashboardRoute) {
                throw new Error("No dashboard assigned to this staff role.");
            }

            // Save staff role for navbar/dashboard UI.
            localStorage.setItem("staffRole", staffRole);

            // Notify navbar about authentication changes.
            window.dispatchEvent(new Event("patient-auth-changed"));

            // Redirect according to staff role.
            router.replace(dashboardRoute);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "MFA verification failed."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleBackToLogin = () => {
        setStep("credentials");
        setAccessToken("");
        setFactorId("");
        setChallengeId("");
        setQrCode("");
        setSecret("");
        setMfaCode("");
        setError("");
        setSuccessMessage("");
        setPassword("");
    };

    return (
        <main className="flex min-h-screen bg-white">
            <section className="flex min-h-screen w-full items-center justify-center px-5 py-12 sm:px-8 lg:min-h-screen lg:w-1/2 lg:justify-start lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-8">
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

                    {error && (
                        <div
                            role="alert"
                            className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                        >
                            {error}
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="mt-6 rounded-xl border border-teal/20 bg-mint px-4 py-3 text-sm text-navy"
                        >
                            {successMessage}
                            <p className="mt-2 text-xs text-navy-muted">
                                Dashboard navigation will be enabled after the staff dashboard is created.
                            </p>
                        </div>
                    )}

                    {step === "credentials" && (
                        <form className="mt-8 space-y-5" onSubmit={handleLogin}>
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
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    required
                                    className="w-full rounded-xl border border-border-clinical px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                />
                            </div>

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
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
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

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isLoading ? "Signing in..." : "Continue to MFA"}
                                {!isLoading && <ArrowRight size={17} />}
                            </button>
                        </form>
                    )}

                    {step === "setup" && (
                        <form className="mt-8 space-y-5" onSubmit={handleVerifyMfa}>
                            <div>
                                <h2 className="text-lg font-bold text-navy">
                                    Set Up Authenticator
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-navy-muted">
                                    Scan this QR code using Google Authenticator or another compatible authenticator app.
                                </p>
                            </div>

                            {qrCode && (
                                <div className="flex justify-center rounded-xl border border-border-clinical bg-white p-5">
                                    <img
                                        src={qrCode}
                                        alt="Authenticator QR code"
                                        className="h-48 w-48 object-contain"
                                    />
                                </div>
                            )}

                            {secret && (
                                <div className="rounded-xl bg-mint p-4">
                                    <p className="text-xs font-semibold text-navy">
                                        Manual setup key
                                    </p>
                                    <p className="mt-2 break-all font-mono text-sm text-navy">
                                        {secret}
                                    </p>
                                </div>
                            )}

                            <div>
                                <label
                                    htmlFor="mfaCode"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    Authenticator Verification Code
                                </label>

                                <input
                                    id="mfaCode"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    pattern="[0-9]{6}"
                                    placeholder="000000"
                                    value={mfaCode}
                                    onChange={(event) =>
                                        setMfaCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                                    }
                                    required
                                    className="w-full rounded-xl border border-border-clinical px-4 py-4 text-center text-xl font-bold tracking-[0.6em] text-navy outline-none transition placeholder:tracking-[0.6em] placeholder:text-navy-muted/40 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal/90 disabled:opacity-60"
                            >
                                {isLoading ? "Verifying..." : "Verify & Activate MFA"}
                                {!isLoading && <ArrowRight size={17} />}
                            </button>
                        </form>
                    )}

                    {step === "challenge" && (
                        <form className="mt-8 space-y-5" onSubmit={handleVerifyMfa}>
                            <div>
                                <h2 className="text-lg font-bold text-navy">
                                    Two-Factor Verification
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-navy-muted">
                                    Enter the 6-digit code from your authenticator app to continue.
                                </p>
                            </div>

                            <div>
                                <label
                                    htmlFor="mfaCode"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    Authenticator Verification Code
                                </label>

                                <input
                                    id="mfaCode"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    pattern="[0-9]{6}"
                                    placeholder="000000"
                                    value={mfaCode}
                                    onChange={(event) =>
                                        setMfaCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                                    }
                                    required
                                    className="w-full rounded-xl border border-border-clinical px-4 py-4 text-center text-xl font-bold tracking-[0.6em] text-navy outline-none transition placeholder:tracking-[0.6em] placeholder:text-navy-muted/40 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal/90 disabled:opacity-60"
                            >
                                {isLoading ? "Verifying..." : "Verify & Sign In"}
                                {!isLoading && <ArrowRight size={17} />}
                            </button>
                        </form>
                    )}

                    {step === "success" && (
                        <div className="mt-8 space-y-4">
                            <button
                                type="button"
                                onClick={handleBackToLogin}
                                className="w-full rounded-xl border border-border-clinical px-5 py-3.5 text-sm font-semibold text-navy transition hover:bg-gray-50"
                            >
                                Back to Staff Login
                            </button>
                        </div>
                    )}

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

            <StaffLoginForm />
        </main>
    );
}
