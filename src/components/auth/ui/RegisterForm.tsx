
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Eye,
    EyeOff,
    ShieldCheck,
} from "lucide-react";

export default function RegisterForm() {
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        dob: "",
        gender: "",
        password: "",
        allergies: "",
        allergyDetails: "",
        medicalConditions: "",
        pregnancy: "",
        medications: "",
        privacyConsent: false,
    });

    const updateField = (field: string, value: string | boolean) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (step === 1) {
            setStep(2);
            return;
        }

        // Backend registration will be connected later.
    };

    return (
        <main className="flex min-h-screen flex-col bg-white lg:flex-row">
            {/* Registration Form */}
            <section className="flex min-h-screen w-full items-center justify-center px-5 py-10 sm:px-8 lg:w-1/2">
                <div className="w-full max-w-lg">
                    <div className="mb-8">
                        <Link href="/" className="text-2xl font-bold text-navy lg:hidden">
                            Dental<span className="text-teal">Care.</span>
                        </Link>

                        <span className="mt-8 block text-xs font-bold uppercase tracking-widest text-teal">
                            Patient Registration
                        </span>

                        <h1 className="mt-3 text-3xl font-bold text-navy">
                            Create Your Account
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-navy-muted">
                            Complete your profile to get started with your dental care.
                        </p>
                    </div>

                    {/* Progress */}
                    <div className="mb-8">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-xs font-semibold text-navy">
                                Step {step} of 2
                            </span>
                            <span className="text-xs text-navy-muted">
                                {step === 1 ? "Personal Information" : "Medical Intake"}
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-teal" : "bg-border-clinical"}`} />
                            <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-teal" : "bg-border-clinical"}`} />
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {step === 1 ? (
                            <>
                                <div>
                                    <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-navy">
                                        Full Name
                                    </label>
                                    <input
                                        id="fullName"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={(e) => updateField("fullName", e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-border-clinical px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-navy">
                                        Phone Number
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="+880 1XXXXXXXXX"
                                        value={formData.phone}
                                        onChange={(e) => updateField("phone", e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-border-clinical px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-navy">
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => updateField("email", e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-border-clinical px-4 py-3.5 text-sm text-navy outline-none transition placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="dob" className="mb-2 block text-sm font-semibold text-navy">
                                            Date of Birth
                                        </label>
                                        <input
                                            id="dob"
                                            type="date"
                                            value={formData.dob}
                                            onChange={(e) => updateField("dob", e.target.value)}
                                            required
                                            className="w-full rounded-xl border border-border-clinical px-3 py-3.5 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="gender" className="mb-2 block text-sm font-semibold text-navy">
                                            Gender
                                        </label>
                                        <select
                                            id="gender"
                                            value={formData.gender}
                                            onChange={(e) => updateField("gender", e.target.value)}
                                            required
                                            className="w-full rounded-xl border border-border-clinical bg-white px-3 py-3.5 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        >
                                            <option value="">Select gender</option>
                                            <option value="female">Female</option>
                                            <option value="male">Male</option>
                                            <option value="other">Other</option>
                                            <option value="prefer-not-to-say">Prefer not to say</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="password" className="mb-2 block text-sm font-semibold text-navy">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            autoComplete="new-password"
                                            placeholder="Create a password"
                                            value={formData.password}
                                            onChange={(e) => updateField("password", e.target.value)}
                                            required
                                            minLength={8}
                                            className="w-full rounded-xl border border-border-clinical px-4 py-3.5 pr-12 text-sm text-navy outline-none placeholder:text-navy-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/10"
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
                                    <p className="mt-2 text-xs text-navy-muted">
                                        Use at least 8 characters.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div>
                                    <h2 className="text-lg font-bold text-navy">
                                        Medical Information
                                    </h2>
                                    <p className="mt-1 text-xs leading-5 text-navy-muted">
                                        Help our dental team understand your medical history.
                                    </p>
                                </div>

                                <div>
                                    <label htmlFor="allergies" className="mb-2 block text-sm font-semibold text-navy">
                                        Do you have any drug allergies?
                                    </label>
                                    <select
                                        id="allergies"
                                        value={formData.allergies}
                                        onChange={(e) => updateField("allergies", e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-border-clinical bg-white px-4 py-3.5 text-sm text-navy outline-none focus:border-teal"
                                    >
                                        <option value="">Select an option</option>
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                        <option value="unknown">Not sure</option>
                                    </select>
                                </div>

                                {formData.allergies === "yes" && (
                                    <div>
                                        <label htmlFor="allergyDetails" className="mb-2 block text-sm font-semibold text-navy">
                                            Please specify your allergies
                                        </label>
                                        <textarea
                                            id="allergyDetails"
                                            rows={2}
                                            value={formData.allergyDetails}
                                            onChange={(e) => updateField("allergyDetails", e.target.value)}
                                            required
                                            placeholder="List any known drug allergies..."
                                            className="w-full resize-none rounded-xl border border-border-clinical px-4 py-3 text-sm text-navy outline-none placeholder:text-navy-muted/60 focus:border-teal"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label htmlFor="medicalConditions" className="mb-2 block text-sm font-semibold text-navy">
                                        Blood Pressure / Diabetes
                                    </label>
                                    <select
                                        id="medicalConditions"
                                        value={formData.medicalConditions}
                                        onChange={(e) => updateField("medicalConditions", e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-border-clinical bg-white px-4 py-3.5 text-sm text-navy outline-none focus:border-teal"
                                    >
                                        <option value="">Select an option</option>
                                        <option value="none">Neither</option>
                                        <option value="blood-pressure">High / Low Blood Pressure</option>
                                        <option value="diabetes">Diabetes</option>
                                        <option value="both">Both</option>
                                        <option value="other">Other / Not sure</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="pregnancy" className="mb-2 block text-sm font-semibold text-navy">
                                        Are you currently pregnant?
                                    </label>
                                    <select
                                        id="pregnancy"
                                        value={formData.pregnancy}
                                        onChange={(e) => updateField("pregnancy", e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-border-clinical bg-white px-4 py-3.5 text-sm text-navy outline-none focus:border-teal"
                                    >
                                        <option value="">Select an option</option>
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                        <option value="not-applicable">Not applicable</option>
                                        <option value="prefer-not-to-say">Prefer not to say</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="medications" className="mb-2 block text-sm font-semibold text-navy">
                                        Current Medications
                                        <span className="ml-1 font-normal text-navy-muted">(Optional)</span>
                                    </label>
                                    <textarea
                                        id="medications"
                                        rows={3}
                                        value={formData.medications}
                                        onChange={(e) => updateField("medications", e.target.value)}
                                        placeholder="List any medications you are currently taking..."
                                        className="w-full resize-none rounded-xl border border-border-clinical px-4 py-3 text-sm text-navy outline-none placeholder:text-navy-muted/60 focus:border-teal"
                                    />
                                </div>

                                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-mint p-4">
                                    <input
                                        type="checkbox"
                                        checked={formData.privacyConsent}
                                        onChange={(e) => updateField("privacyConsent", e.target.checked)}
                                        required
                                        className="mt-1 h-4 w-4 shrink-0 accent-teal"
                                    />
                                    <span className="text-xs leading-6 text-navy-muted">
                                        I consent to the collection and processing of my
                                        medical information for dental care purposes and
                                        agree to the Privacy Policy.
                                    </span>
                                </label>
                            </>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex gap-3 pt-2">
                            {step === 2 && (
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-clinical px-4 py-3.5 text-sm font-semibold text-navy transition hover:bg-ice"
                                >
                                    <ArrowLeft size={17} />
                                    Back
                                </button>
                            )}

                            <button
                                type="submit"
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal/90"
                            >
                                {step === 1 ? "Continue" : "Create Account"}
                                <ArrowRight size={17} />
                            </button>
                        </div>
                    </form>

                    {step === 2 && (
                        <div className="mt-5 flex items-center gap-2 text-xs text-navy-muted">
                            <ShieldCheck size={16} className="shrink-0 text-teal" />
                            Your medical information is intended for authorized care purposes.
                        </div>
                    )}

                    <p className="mt-8 text-center text-sm text-navy-muted">
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold text-teal hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </section>

            {/* Image Section - Right */}
            <section className="relative hidden min-h-screen w-1/2 overflow-hidden lg:block">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/images/auth/register.jpg')",
                    }}
                />
                <div className="absolute inset-0 bg-navy/70" />

                <div className="relative z-10 flex min-h-screen flex-col justify-between p-12 xl:p-16">
                    <Link href="/" className="text-2xl font-bold text-white">
                        Dental<span className="text-teal">Care.</span>
                    </Link>

                    <div className="max-w-lg">
                        <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
                            Start Your Journey
                        </span>

                        <h2 className="mt-7 text-4xl font-bold leading-tight text-white xl:text-5xl">
                            Your Dental Health Deserves Personal Care.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-white/80">
                            Create your patient profile and make your dental
                            care experience simpler and more connected.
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
