
"use client";

import { useState } from "react";
import {
    MapPin,
    Clock3,
    Phone,
    Mail,
    Send,
    Accessibility,
    Car,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

const branches = [
    {
        id: "main",
        name: "Main Clinic — Demo Branch",
        address: "Demo address, Dhaka, Bangladesh",
        phone: "+880 1000-000000",
        hours: "Saturday – Thursday: 9:00 AM – 8:00 PM",
    },
    {
        id: "north",
        name: "North Clinic — Demo Branch",
        address: "Demo address, Chattogram, Bangladesh",
        phone: "+880 1000-000001",
        hours: "Saturday – Thursday: 10:00 AM – 7:00 PM",
    },
    {
        id: "east",
        name: "East Clinic — Demo Branch",
        address: "Demo address, Cumilla, Bangladesh",
        phone: "+880 1000-000002",
        hours: "Saturday – Thursday: 9:00 AM – 6:00 PM",
    },
];

type FormState = {
    name: string;
    email: string;
    phone: string;
    branch: string;
    subject: string;
    message: string;
};

const initialForm: FormState = {
    name: "",
    email: "",
    phone: "",
    branch: "",
    subject: "",
    message: "",
};

export default function ContactPage() {
    const [form, setForm] = useState<FormState>(initialForm);
    const [errors, setErrors] = useState<Partial<FormState>>({});
    const [submitted, setSubmitted] = useState(false);

    function update(field: keyof FormState, value: string) {
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
        setSubmitted(false);
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const nextErrors: Partial<FormState> = {};

        if (!form.name.trim()) nextErrors.name = "Please enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            nextErrors.email = "Please enter a valid email address.";
        }
        if (!form.phone.trim() || form.phone.trim().length < 7) {
            nextErrors.phone = "Please enter a valid phone number.";
        }
        if (!form.branch) nextErrors.branch = "Please select a clinic branch.";
        if (!form.message.trim() || form.message.trim().length < 10) {
            nextErrors.message = "Please enter at least 10 characters.";
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length === 0) {
            setSubmitted(true);
            setForm(initialForm);
        }
    }

    return (
        <main className="min-h-screen bg-ice pb-16">
            <section className="bg-canvas py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-teal">Get in Touch</span>
                    <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">We’re Here to Help You Smile</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
                        Find clinic information, explore branch details, or send a general inquiry.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {branches.map((branch) => (
                        <article key={branch.id} className="rounded-xl border border-border-clinical bg-canvas p-5">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-mint text-teal">
                                <MapPin size={21} />
                            </div>
                            <h2 className="mt-4 font-bold text-navy">{branch.name}</h2>
                            <p className="mt-2 text-sm leading-6 text-navy-muted">{branch.address}</p>
                            <div className="mt-4 space-y-3 border-t border-border-clinical pt-4 text-xs text-navy-muted">
                                <p className="flex items-start gap-2">
                                    <Phone size={15} className="shrink-0 text-teal" />
                                    <span>{branch.phone} <span className="text-[10px]">(Demo contact)</span></span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <Clock3 size={15} className="shrink-0 text-teal" />
                                    <span>{branch.hours}</span>
                                </p>
                            </div>
                            <div className="mt-4 overflow-hidden rounded-lg border border-border-clinical bg-ice p-4">
                                <p className="text-xs font-semibold text-navy">Map Location Preview</p>
                                <p className="mt-1 text-[11px] text-navy-muted">
                                    Demo location only. No verified clinic map location is configured.
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-3">
                    <div className="space-y-5 lg:col-span-1">
                        <div className="rounded-xl border border-border-clinical bg-canvas p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint text-teal">
                                    <Car size={20} />
                                </div>
                                <h3 className="font-bold text-navy">Parking & Access</h3>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-navy-muted">
                                Parking availability and access information should be confirmed with the selected clinic branch before visiting.
                            </p>
                        </div>

                        <div className="rounded-xl border border-border-clinical bg-canvas p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint text-teal">
                                    <Accessibility size={20} />
                                </div>
                                <h3 className="font-bold text-navy">Accessibility</h3>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-navy-muted">
                                Contact the clinic before your visit to confirm wheelchair access and other accessibility arrangements.
                            </p>
                        </div>

                        <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                            <div className="flex items-center gap-3">
                                <AlertCircle size={21} className="text-rose-700" />
                                <h3 className="font-bold text-rose-900">Dental Emergency Guidance</h3>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-rose-900/80">
                                For severe facial swelling, uncontrolled bleeding, serious injury, or difficulty breathing or swallowing, seek urgent medical attention immediately. Do not wait for a website inquiry response.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border-clinical bg-canvas p-5 sm:p-7 lg:col-span-2">
                        <h2 className="text-xl font-bold text-navy">Send an Inquiry</h2>
                        <p className="mt-2 text-sm text-navy-muted">
                            Complete the form and review your details before submitting.
                        </p>

                        {submitted && (
                            <div role="status" className="mt-5 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                                <CheckCircle2 size={19} className="shrink-0" />
                                <p><strong>Demo submission successful.</strong> Your message was validated locally but was not sent or stored.</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-semibold text-navy">Full Name *</span>
                                    <input
                                        value={form.name}
                                        onChange={(e) => update("name", e.target.value)}
                                        className="min-h-11 w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm outline-none focus:border-teal"
                                        placeholder="Your name"
                                        aria-invalid={!!errors.name}
                                    />
                                    {errors.name && <span className="mt-1 block text-xs text-rose-600">{errors.name}</span>}
                                </label>
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-semibold text-navy">Email Address *</span>
                                    <input
                                        type="email"
                                        value={form.email}
                                        onChange={(e) => update("email", e.target.value)}
                                        className="min-h-11 w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm outline-none focus:border-teal"
                                        placeholder="you@example.com"
                                        aria-invalid={!!errors.email}
                                    />
                                    {errors.email && <span className="mt-1 block text-xs text-rose-600">{errors.email}</span>}
                                </label>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-semibold text-navy">Phone Number *</span>
                                    <input
                                        type="tel"
                                        value={form.phone}
                                        onChange={(e) => update("phone", e.target.value)}
                                        className="min-h-11 w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm outline-none focus:border-teal"
                                        placeholder="+880..."
                                        aria-invalid={!!errors.phone}
                                    />
                                    {errors.phone && <span className="mt-1 block text-xs text-rose-600">{errors.phone}</span>}
                                </label>
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-semibold text-navy">Preferred Branch *</span>
                                    <select
                                        value={form.branch}
                                        onChange={(e) => update("branch", e.target.value)}
                                        className="min-h-11 w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm outline-none focus:border-teal"
                                        aria-invalid={!!errors.branch}
                                    >
                                        <option value="">Select a branch</option>
                                        {branches.map((branch) => (
                                            <option key={branch.id} value={branch.id}>{branch.name}</option>
                                        ))}
                                    </select>
                                    {errors.branch && <span className="mt-1 block text-xs text-rose-600">{errors.branch}</span>}
                                </label>
                            </div>

                            <label className="block">
                                <span className="mb-1.5 block text-xs font-semibold text-navy">Subject</span>
                                <input
                                    value={form.subject}
                                    onChange={(e) => update("subject", e.target.value)}
                                    className="min-h-11 w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm outline-none focus:border-teal"
                                    placeholder="What is your inquiry about?"
                                />
                            </label>

                            <label className="block">
                                <span className="mb-1.5 block text-xs font-semibold text-navy">Message *</span>
                                <textarea
                                    value={form.message}
                                    onChange={(e) => update("message", e.target.value)}
                                    rows={5}
                                    className="w-full resize-y rounded-lg border border-border-clinical bg-ice p-3 text-sm outline-none focus:border-teal"
                                    placeholder="Write your message (at least 10 characters)..."
                                    aria-invalid={!!errors.message}
                                />
                                {errors.message && <span className="mt-1 block text-xs text-rose-600">{errors.message}</span>}
                            </label>

                            <button
                                type="submit"
                                className="inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-white transition hover:bg-teal-hover sm:w-auto"
                            >
                                Submit Demo Inquiry <Send size={16} />
                            </button>
                            <p className="text-[11px] leading-5 text-navy-muted">
                                Demo form only. No personal information is transmitted or stored.
                            </p>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}
