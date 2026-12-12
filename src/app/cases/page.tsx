
"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { BEFORE_AFTER_CASES } from "@/data/cases";

export default function CasesPage() {
    const [category, setCategory] = useState("All Cases");

    const categories = [
        "All Cases",
        ...Array.from(
            new Set(BEFORE_AFTER_CASES.map((item) => item.category))
        ),
    ];

    const filteredCases = useMemo(() => {
        return category === "All Cases"
            ? BEFORE_AFTER_CASES
            : BEFORE_AFTER_CASES.filter(
                (item) => item.category === category
            );
    }, [category]);

    return (
        <main className="min-h-screen bg-ice pb-16">
            {/* Hero Section */}
            <section className="bg-canvas py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-teal">
                        Clinical Gallery
                    </span>

                    <h1 className="mt-3 max-w-2xl text-3xl font-bold text-navy sm:text-4xl">
                        Explore Smile Transformations
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
                        Explore illustrative dental case presentations and
                        learn about different treatment approaches through
                        standardized before-and-after comparisons.
                    </p>
                </div>
            </section>

            {/* Cases Section */}
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Category Filters */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((item) => {
                            const isActive = category === item;

                            return (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setCategory(item)}
                                    className={`min-h-10 rounded-full px-4 text-xs font-semibold transition ${isActive
                                            ? "bg-teal text-white"
                                            : "border border-border-clinical bg-canvas text-navy hover:border-teal"
                                        }`}
                                >
                                    {item}
                                </button>
                            );
                        })}
                    </div>

                    <span className="text-xs text-navy-muted">
                        {filteredCases.length} cases
                    </span>
                </div>

                {/* Cases Grid */}
                {filteredCases.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
                    >
                        {filteredCases.map((item) => (
                            <motion.div layout key={item.id}>
                                <BeforeAfterSlider item={item} />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <div className="rounded-xl border border-border-clinical bg-canvas p-10 text-center">
                        <p className="text-sm text-navy-muted">
                            No cases found in this category.
                        </p>
                    </div>
                )}

                {/* Clinical Notice */}
                <div className="mt-10 rounded-xl border border-border-clinical bg-canvas p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                        <Info
                            size={20}
                            className="mt-0.5 shrink-0 text-teal"
                        />

                        <div>
                            <h3 className="font-bold text-navy">
                                Clinical Ethics & Consent Notice
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-navy-muted">
                                All images and case details on this
                                demonstration page are illustrative. They do
                                not represent verified patient outcomes,
                                actual clinical records, or real patient
                                consent. Treatment results vary by individual.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Consultation CTA */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-navy p-6 sm:p-8">
                    <div>
                        <h3 className="text-xl font-bold text-white">
                            Ready to discuss your smile goals?
                        </h3>

                        <p className="mt-2 text-sm text-white/70">
                            Explore treatment options with a dental
                            professional.
                        </p>
                    </div>

                    <Link
                        href="/book"
                        className="inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-white transition hover:bg-teal-hover"
                    >
                        Book Consultation
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
