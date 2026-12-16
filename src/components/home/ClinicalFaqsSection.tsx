"use client";

import { useEffect, useState } from "react";
import { AlertCircle, HelpCircle } from "lucide-react";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { CmsFaqItem } from "@/services/cmsContent";
import { getPublicFaqs } from "@/services/publicContent";

export function ClinicalFaqsSection() {
    const [faqs, setFaqs] = useState<CmsFaqItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadFaqs() {
            try {
                setLoading(true);
                setError("");
                const data = await getPublicFaqs();
                if (active) setFaqs(data);
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load clinical FAQs.",
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        void loadFaqs();
        return () => {
            active = false;
        };
    }, []);

    return (
        <section className="bg-canvas py-14 sm:py-16">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Clinical FAQs"
                    title="Frequently Asked Questions"
                    description="Clear answers on preventive checkups, cosmetic care, and clinical procedures."
                    align="center"
                />

                <div className="mt-8">
                    {loading ? (
                        <div className="space-y-3">
                            {[1, 2, 3].map((n) => (
                                <div
                                    key={n}
                                    className="h-14 animate-pulse rounded-card border border-border-clinical bg-ice"
                                />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="flex items-center justify-center gap-2 rounded-card border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
                            <AlertCircle className="size-4 shrink-0" />
                            <span>{error}</span>
                        </div>
                    ) : faqs.length === 0 ? (
                        <div className="rounded-card border border-border-clinical bg-ice p-8 text-center">
                            <HelpCircle className="mx-auto size-8 text-teal" />
                            <p className="mt-2 text-sm font-semibold text-navy">
                                No FAQs published yet
                            </p>
                        </div>
                    ) : (
                        <FaqAccordion
                            items={faqs.map((f) => ({
                                question: f.question,
                                answer: f.answer,
                            }))}
                        />
                    )}
                </div>
            </div>
        </section>
    );
}
