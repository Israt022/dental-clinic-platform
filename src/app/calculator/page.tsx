
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Calculator,
    Check,
    Info,
    Minus,
    Plus,
    ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";

import {
    calculateServicePrice,
    formatBDT,
    getDefaultSelection,
    type CalculatorSelection,
} from "@/lib/calculator";
import { getPublicDentalServices } from "@/services/cmsContent";
import type { CmsDentalService } from "@/services/cmsContent";

export default function CalculatorPage() {
    const [services, setServices] = useState<CmsDentalService[]>([]);
    const [selected, setSelected] = useState<
        Record<string, CalculatorSelection>
    >({});
    const [insurance, setInsurance] = useState(false);
    const [installments, setInstallments] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        async function loadServices() {
            try {
                const data = await getPublicDentalServices();

                if (!mounted) return;

                const available = data.filter(
                    (service) => service.isActive && service.isCalculatorEnabled
                );

                setServices(available);
            } catch (err) {
                console.error("Failed to load calculator services:", err);
                if (mounted) setError("Unable to load treatment options. Please try again.");
            } finally {
                if (mounted) setLoading(false);
            }
        }

        loadServices();

        return () => {
            mounted = false;
        };
    }, []);

    const selectedTreatments = useMemo(() => {
        return services
            .filter((service) => selected[service.id])
            .map((service) => {
                const choice = selected[service.id];

                return {
                    service,
                    choice,
                    total: calculateServicePrice(service, choice),
                };
            });
    }, [services, selected]);

    const subtotal = selectedTreatments.reduce(
        (sum, item) => sum + item.total,
        0
    );

    const insuranceDiscount = insurance
        ? Math.round(subtotal * 0.1)
        : 0;

    const total = Math.max(0, subtotal - insuranceDiscount);
    const monthly = Math.ceil(total / installments);

    const categories = useMemo(
        () => [...new Set(services.map((service) => service.category))],
        [services]
    );

    function toggleTreatment(service: CmsDentalService) {
        setSelected((prev) => {
            const next = { ...prev };

            if (next[service.id]) {
                delete next[service.id];
            } else {
                next[service.id] = getDefaultSelection(service);
            }

            return next;
        });
    }

    function updateSelection(
        id: string,
        patch: Partial<CalculatorSelection>
    ) {
        setSelected((prev) => ({
            ...prev,
            [id]: { ...prev[id], ...patch },
        }));
    }

    return (
        <main className="min-h-screen bg-ice pb-16">
            <section className="border-b border-border-clinical bg-canvas py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1.5 text-xs font-semibold text-teal">
                            <Calculator size={15} />
                            TREATMENT COST ESTIMATOR
                        </span>

                        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                            Plan Your Dental Care With Cost Clarity
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
                            Build a treatment estimate by selecting procedures, quantities,
                            and available material options. Prices are illustrative estimates.
                        </p>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
                <section className="space-y-6 lg:col-span-8">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-bold text-navy">
                                Choose Treatments
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Select one or more procedures.
                            </p>
                        </div>

                        <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
                            {selectedTreatments.length} selected
                        </span>
                    </div>

                    {loading ? (
                        <div className="grid gap-3 sm:grid-cols-2">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-36 animate-pulse rounded-xl bg-white"
                                />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="rounded-xl border border-rose-200 bg-white p-5 text-sm text-rose-700">
                            {error}
                        </div>
                    ) : services.length === 0 ? (
                        <div className="rounded-xl border border-border-clinical bg-canvas p-6 text-center">
                            <Calculator className="mx-auto h-8 w-8 text-teal" />
                            <p className="mt-3 font-semibold text-navy">
                                No calculator treatments available
                            </p>
                            <p className="mt-1 text-sm text-navy-muted">
                                Please check back later.
                            </p>
                        </div>
                    ) : (
                        categories.map((category) => {
                            const items = services.filter(
                                (service) => service.category === category
                            );

                            return (
                                <div key={category} className="space-y-3">
                                    <h3 className="text-sm font-bold text-navy">
                                        {category}
                                    </h3>

                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {items.map((service) => {
                                            const active = !!selected[service.id];

                                            return (
                                                <motion.button
                                                    whileTap={{ scale: 0.99 }}
                                                    key={service.id}
                                                    type="button"
                                                    onClick={() => toggleTreatment(service)}
                                                    aria-pressed={active}
                                                    className={`rounded-xl border p-4 text-left transition ${active
                                                            ? "border-teal bg-mint"
                                                            : "border-border-clinical bg-canvas hover:border-teal/50"
                                                        }`}
                                                >
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div>
                                                            <p className="font-semibold text-navy">
                                                                {service.name}
                                                            </p>
                                                            <p className="mt-1 text-xs text-navy-muted">
                                                                {service.durationMins} min typical chair time
                                                            </p>
                                                        </div>

                                                        <span
                                                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${active
                                                                    ? "border-teal bg-teal text-white"
                                                                    : "border-border-clinical"
                                                                }`}
                                                        >
                                                            {active && <Check size={14} />}
                                                        </span>
                                                    </div>

                                                    <p className="mt-4 text-lg font-bold tabular-nums text-teal">
                                                        From {formatBDT(service.basePrice)}
                                                    </p>
                                                    <p className="text-xs text-navy-muted">
                                                        per {service.calculatorMeta.unitLabel || "service"}
                                                    </p>
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })
                    )}

                    {selectedTreatments.length > 0 && (
                        <div className="rounded-xl border border-border-clinical bg-canvas p-5">
                            <h3 className="mb-4 font-bold text-navy">
                                Customize Your Estimate
                            </h3>

                            <div className="space-y-5">
                                {selectedTreatments.map(({ service, choice, total }) => {
                                    const meta = service.calculatorMeta;
                                    const tiers = meta.materialTiers ?? [];
                                    const durations = meta.orthoDurationsMonths ?? [];

                                    return (
                                        <div
                                            key={service.id}
                                            className="border-b border-border-clinical pb-4 last:border-0"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <p className="font-semibold text-navy">
                                                    {service.name}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() => toggleTreatment(service)}
                                                    className="text-xs font-semibold text-rose-600 hover:underline"
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            {tiers.length > 0 && (
                                                <label className="mt-3 block">
                                                    <span className="mb-1 block text-xs font-semibold text-navy-muted">
                                                        Material / Treatment Tier
                                                    </span>

                                                    <select
                                                        value={choice.tierId}
                                                        onChange={(event) =>
                                                            updateSelection(service.id, {
                                                                tierId: event.target.value,
                                                            })
                                                        }
                                                        className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy"
                                                    >
                                                        {tiers.map((tier) => (
                                                            <option key={tier.id} value={tier.id}>
                                                                {tier.label} (
                                                                {tier.priceMultiplier}x)
                                                            </option>
                                                        ))}
                                                    </select>
                                                </label>
                                            )}

                                            {meta.supportsOrthoDuration && durations.length > 0 && (
                                                <label className="mt-3 block">
                                                    <span className="mb-1 block text-xs font-semibold text-navy-muted">
                                                        Estimated treatment duration
                                                    </span>

                                                    <select
                                                        value={choice.months}
                                                        onChange={(event) =>
                                                            updateSelection(service.id, {
                                                                months: Number(event.target.value),
                                                            })
                                                        }
                                                        className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy"
                                                    >
                                                        {durations.map((month) => (
                                                            <option key={month} value={month}>
                                                                {month} months
                                                            </option>
                                                        ))}
                                                    </select>
                                                </label>
                                            )}

                                            {meta.supportsQuantity && (
                                                <div className="mt-3 flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-navy-muted">
                                                        Quantity ({meta.unitLabel})
                                                    </span>

                                                    <div className="flex items-center gap-3">
                                                        <button
                                                            type="button"
                                                            aria-label="Decrease quantity"
                                                            disabled={choice.quantity <= 1}
                                                            onClick={() =>
                                                                updateSelection(service.id, {
                                                                    quantity: Math.max(1, choice.quantity - 1),
                                                                })
                                                            }
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-clinical disabled:opacity-40"
                                                        >
                                                            <Minus size={15} />
                                                        </button>

                                                        <span className="w-5 text-center font-bold tabular-nums">
                                                            {choice.quantity}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            aria-label="Increase quantity"
                                                            disabled={choice.quantity >= meta.maxQuantity}
                                                            onClick={() =>
                                                                updateSelection(service.id, {
                                                                    quantity: Math.min(
                                                                        meta.maxQuantity,
                                                                        choice.quantity + 1
                                                                    ),
                                                                })
                                                            }
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-clinical disabled:opacity-40"
                                                        >
                                                            <Plus size={15} />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}

                                            <p className="mt-3 text-right text-sm font-bold text-teal">
                                                {formatBDT(total)}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="rounded-xl border border-border-clinical bg-canvas p-5">
                        <div className="flex items-start gap-3">
                            <ShieldCheck className="mt-0.5 text-teal" size={21} />
                            <div>
                                <h3 className="font-bold text-navy">
                                    Insurance & Payment Options
                                </h3>
                                <p className="mt-1 text-xs leading-5 text-navy-muted">
                                    Illustrative options only. Actual eligibility depends on
                                    your provider and clinic assessment.
                                </p>
                            </div>
                        </div>

                        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg bg-ice p-3">
                            <input
                                type="checkbox"
                                checked={insurance}
                                onChange={(event) => setInsurance(event.target.checked)}
                                className="h-4 w-4 accent-teal"
                            />
                            <span className="text-sm font-medium text-navy">
                                Apply illustrative 10% insurance adjustment
                            </span>
                        </label>

                        <label className="mt-4 block">
                            <span className="mb-1 block text-xs font-semibold text-navy-muted">
                                Installment preview
                            </span>

                            <select
                                value={installments}
                                onChange={(event) =>
                                    setInstallments(Number(event.target.value))
                                }
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy"
                            >
                                {[1, 3, 6, 9, 12].map((month) => (
                                    <option key={month} value={month}>
                                        {month === 1
                                            ? "Pay in full"
                                            : `${month} monthly installments`}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>
                </section>

                <aside className="lg:col-span-4">
                    <div className="sticky top-28 rounded-xl border border-border-clinical bg-canvas p-5 shadow-sm">
                        <h2 className="text-lg font-bold text-navy">Your Estimate</h2>
                        <p className="mt-1 text-xs text-navy-muted">
                            Illustrative quotation breakdown
                        </p>

                        <div className="my-5 space-y-3">
                            {selectedTreatments.length === 0 ? (
                                <p className="rounded-lg bg-ice p-4 text-sm text-navy-muted">
                                    Select a treatment to see your estimated cost.
                                </p>
                            ) : (
                                selectedTreatments.map(({ service, total }) => (
                                    <div
                                        key={service.id}
                                        className="flex justify-between gap-3 text-sm"
                                    >
                                        <span className="text-navy-muted">{service.name}</span>
                                        <span className="font-semibold tabular-nums text-navy">
                                            {formatBDT(total)}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="space-y-3 border-t border-border-clinical pt-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-navy-muted">Subtotal</span>
                                <span className="font-semibold tabular-nums">
                                    {formatBDT(subtotal)}
                                </span>
                            </div>

                            {insurance && (
                                <div className="flex justify-between text-emerald-700">
                                    <span>Illustrative adjustment</span>
                                    <span>-{formatBDT(insuranceDiscount)}</span>
                                </div>
                            )}

                            <div className="flex justify-between border-t border-border-clinical pt-3">
                                <span className="font-bold text-navy">Estimated Total</span>
                                <span className="text-xl font-bold tabular-nums text-teal">
                                    {formatBDT(total)}
                                </span>
                            </div>

                            {installments > 1 && (
                                <div className="rounded-lg bg-mint p-3">
                                    <p className="text-xs text-teal">
                                        Estimated monthly amount
                                    </p>
                                    <p className="mt-1 text-lg font-bold tabular-nums text-teal">
                                        {formatBDT(monthly)}
                                    </p>
                                    <p className="text-xs text-teal">
                                        For {installments} months (demo calculation)
                                    </p>
                                </div>
                            )}
                        </div>

                        <Link
                            href={
                                selectedTreatments.length
                                    ? `/book?service=${encodeURIComponent(
                                        selectedTreatments[0].service.slug
                                    )}`
                                    : "/book"
                            }
                            className="mt-6 flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-white transition hover:bg-teal-hover"
                        >
                            Continue to Booking <ArrowRight size={16} />
                        </Link>

                        <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-navy-muted">
                            <Info size={14} className="mt-0.5 shrink-0" />
                            This is not a confirmed quote. Final pricing requires clinical
                            examination.
                        </p>
                    </div>
                </aside>
            </div>
        </main>
    );
}
