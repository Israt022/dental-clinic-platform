"use client";

import { useEffect, useState } from "react";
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

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface PublicBranch {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  email: string | null;
}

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
  const [branches, setBranches] = useState<PublicBranch[]>([]);
  const [loadingBranches, setLoadingBranches] = useState(true);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadBranches() {
      try {
        const res = await fetch(`${API_URL}/public/content/branches`, {
          cache: "no-store",
        });
        const json = await res.json();
        if (mounted && res.ok && json.success && Array.isArray(json.data)) {
          setBranches(json.data);
        }
      } catch {
        // Keep empty state gracefully
      } finally {
        if (mounted) setLoadingBranches(false);
      }
    }
    void loadBranches();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setError("");
    setSubmitted(false);
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          branchId: form.branch || undefined,
          subject: form.subject.trim() || undefined,
          message: form.message.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to send inquiry.");
      }
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit inquiry.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-ice pb-16">
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Contact &amp; Locations
          </span>
          <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Get in Touch With Our Clinics
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
            Find our active clinic branches, operating hours, emergency dental
            triage details, and send us an inquiry.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Branches */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-lg font-bold text-navy">Our Clinic Branches</h2>

            {loadingBranches ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-32 animate-pulse rounded-2xl border border-border-clinical bg-canvas"
                  />
                ))}
              </div>
            ) : branches.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border-clinical bg-canvas p-6 text-center text-xs text-navy-muted">
                No active clinic branches are listed at the moment.
              </div>
            ) : (
              branches.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-2xl border border-border-clinical bg-canvas p-5 shadow-xs"
                >
                  <h3 className="text-base font-bold text-navy">
                    {branch.name}
                  </h3>
                  <div className="mt-3 space-y-2 text-xs text-navy-muted">
                    {branch.address && (
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                        <span>{branch.address}</span>
                      </p>
                    )}
                    {branch.phone && (
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 shrink-0 text-teal" />
                        <a
                          href={`tel:${branch.phone}`}
                          className="hover:text-teal"
                        >
                          {branch.phone}
                        </a>
                      </p>
                    )}
                    {branch.email && (
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4 shrink-0 text-teal" />
                        <a
                          href={`mailto:${branch.email}`}
                          className="hover:text-teal"
                        >
                          {branch.email}
                        </a>
                      </p>
                    )}
                    <p className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 shrink-0 text-teal" />
                      <span>Saturday – Thursday: 9:00 AM – 8:00 PM</span>
                    </p>
                  </div>
                </div>
              ))
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border-clinical bg-canvas p-4 text-xs">
                <Car className="mb-2 h-4 w-4 text-teal" />
                <p className="font-semibold text-navy">Patient Parking</p>
                <p className="mt-0.5 text-navy-muted">
                  On-site parking available
                </p>
              </div>
              <div className="rounded-xl border border-border-clinical bg-canvas p-4 text-xs">
                <Accessibility className="mb-2 h-4 w-4 text-teal" />
                <p className="font-semibold text-navy">Accessibility</p>
                <p className="mt-0.5 text-navy-muted">
                  Wheelchair-friendly entrance
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border-clinical bg-canvas p-6 shadow-xs sm:p-8"
            >
              <h2 className="text-lg font-bold text-navy">Send an Inquiry</h2>
              <p className="mt-1 text-xs text-navy-muted">
                Questions about treatments, branches, or appointments? Send us a message directly.
              </p>

              {error && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              {submitted && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Thank you! Your inquiry has been received by our clinic team.
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-border-clinical bg-ice px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-border-clinical bg-ice px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-border-clinical bg-ice px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-canvas focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Preferred Branch
                  </label>
                  <select
                    value={form.branch}
                    onChange={(e) =>
                      setForm({ ...form, branch: e.target.value })
                    }
                    className="w-full rounded-xl border border-border-clinical bg-ice px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-canvas focus:outline-none"
                  >
                    <option value="">Any Branch</option>
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full rounded-xl border border-border-clinical bg-ice px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-canvas focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Message *
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full rounded-xl border border-border-clinical bg-ice px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-canvas focus:outline-none"
                />
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
