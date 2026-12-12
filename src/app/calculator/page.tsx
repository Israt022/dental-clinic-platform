
"use client";

import { useMemo, useState } from "react";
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

type Treatment = {
    id: string;
    name: string;
    category: string;
    price: number;
    unit: string;
    duration: number;
    tiers?: { name: string; price: number }[];
};

const treatments: Treatment[] = [
    { id: "cleaning", name: "Professional Teeth Cleaning", category: "Preventive", price: 2500, unit: "session", duration: 45 },
    { id: "filling", name: "Dental Filling", category: "Restorative", price: 1800, unit: "tooth", duration: 40 },
    { id: "whitening", name: "Teeth Whitening", category: "Cosmetic", price: 8500, unit: "session", duration: 60 },
    { id: "root-canal", name: "Root Canal Treatment", category: "Restorative", price: 6500, unit: "tooth", duration: 90 },
    {
        id: "crown", name: "Dental Crown", category: "Restorative", price: 9000, unit: "tooth", duration: 60,
        tiers: [
            { name: "Standard", price: 9000 },
            { name: "Premium Ceramic", price: 14000 },
            { name: "Zirconia", price: 18000 },
        ],
    },
    {
        id: "implant", name: "Dental Implant", category: "Implants", price: 45000, unit: "implant", duration: 120,
        tiers: [
            { name: "Standard", price: 45000 },
            { name: "Premium", price: 65000 },
        ],
    },
    {
        id: "braces", name: "Orthodontic Braces", category: "Orthodontics", price: 45000, unit: "treatment", duration: 45,
        tiers: [
            { name: "Metal Braces", price: 45000 },
            { name: "Ceramic Braces", price: 65000 },
            { name: "Clear Aligners", price: 95000 },
        ],
    },
    { id: "extraction", name: "Tooth Extraction", category: "Oral Surgery", price: 2500, unit: "tooth", duration: 40 },
];

type Selection = {
    quantity: number;
    tier: string;
    months: number;
};

const money = (value: number) =>
    `৳${value.toLocaleString("en-BD")}`;

export default function CalculatorPage() {
    const [selected, setSelected] = useState<Record<string, Selection>>({});
    const [insurance, setInsurance] = useState(false);
    const [installments, setInstallments] = useState(1);

    const selectedTreatments = useMemo(() => {
        return treatments
            .filter((t) => selected[t.id])
            .map((t) => {
                const choice = selected[t.id];
                const tierPrice =
                    t.tiers?.find((tier) => tier.name === choice.tier)?.price ?? t.price;

                const multiplier = t.id === "braces"
                    ? Math.max(1, choice.months / 12)
                    : choice.quantity;

                return {
                    ...t,
                    ...choice,
                    unitPrice: tierPrice,
                    total: Math.round(tierPrice * multiplier),
                };
            });
    }, [selected]);

    const subtotal = selectedTreatments.reduce((sum, item) => sum + item.total, 0);
    const insuranceDiscount = insurance ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal - insuranceDiscount);
    const monthly = Math.ceil(total / installments);

    function toggleTreatment(t: Treatment) {
        setSelected((prev) => {
            const next = { ...prev };
            if (next[t.id]) {
                delete next[t.id];
            } else {
                next[t.id] = {
                    quantity: 1,
                    tier: t.tiers?.[0]?.name ?? "",
                    months: 12,
                };
            }
            return next;
        });
    }

    function updateSelection(id: string, patch: Partial<Selection>) {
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
                            <Calculator size={15} /> TREATMENT COST ESTIMATOR
                        </span>
                        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                            Plan Your Dental Care With Cost Clarity
                        </h1>
                        <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
                            Build a treatment estimate by selecting procedures, quantities,
                            and material options. All prices are illustrative demo estimates.
                        </p>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
                <section className="space-y-6 lg:col-span-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-navy">Choose Treatments</h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Select one or more procedures.
                            </p>
                        </div>
                        <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
                            {selectedTreatments.length} selected
                        </span>
                    </div>

                    {["Preventive", "Restorative", "Cosmetic", "Implants", "Orthodontics", "Oral Surgery"].map((category) => {
                        const items = treatments.filter((t) => t.category === category);
                        if (!items.length) return null;

                        return (
                            <div key={category} className="space-y-3">
                                <h3 className="text-sm font-bold text-navy">{category}</h3>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {items.map((t) => {
                                        const active = !!selected[t.id];

                                        return (
                                            <motion.button
                                                whileTap={{ scale: 0.99 }}
                                                key={t.id}
                                                type="button"
                                                onClick={() => toggleTreatment(t)}
                                                className={`rounded-xl border p-4 text-left transition ${active
                                                        ? "border-teal bg-mint"
                                                        : "border-border-clinical bg-canvas hover:border-teal/50"
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <p className="font-semibold text-navy">{t.name}</p>
                                                        <p className="mt-1 text-xs text-navy-muted">
                                                            {t.duration} min typical chair time
                                                        </p>
                                                    </div>
                                                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${active ? "border-teal bg-teal text-white" : "border-border-clinical"
                                                        }`}>
                                                        {active && <Check size={14} />}
                                                    </span>
                                                </div>
                                                <p className="mt-4 text-lg font-bold tabular-nums text-teal">
                                                    From {money(t.price)}
                                                </p>
                                                <p className="text-xs text-navy-muted">per {t.unit}</p>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}

                    {selectedTreatments.length > 0 && (
                        <div className="rounded-xl border border-border-clinical bg-canvas p-5">
                            <h3 className="mb-4 font-bold text-navy">Customize Your Estimate</h3>
                            <div className="space-y-5">
                                {selectedTreatments.map((item) => (
                                    <div key={item.id} className="border-b border-border-clinical pb-4 last:border-0">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <p className="font-semibold text-navy">{item.name}</p>
                                            <button
                                                onClick={() => toggleTreatment(item)}
                                                className="text-xs font-semibold text-rose-600 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>

                                        {item.tiers && (
                                            <label className="mt-3 block">
                                                <span className="mb-1 block text-xs font-semibold text-navy-muted">
                                                    Material / Treatment Tier
                                                </span>
                                                <select
                                                    value={item.tier}
                                                    onChange={(e) => updateSelection(item.id, { tier: e.target.value })}
                                                    className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy"
                                                >
                                                    {item.tiers.map((tier) => (
                                                        <option key={tier.name} value={tier.name}>
                                                            {tier.name} — {money(tier.price)}
                                                        </option>
                                                    ))}
                                                </select>
                                            </label>
                                        )}

                                        {item.id === "braces" ? (
                                            <label className="mt-3 block">
                                                <span className="mb-1 block text-xs font-semibold text-navy-muted">
                                                    Estimated treatment duration
                                                </span>
                                                <select
                                                    value={item.months}
                                                    onChange={(e) => updateSelection(item.id, { months: Number(e.target.value) })}
                                                    className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy"
                                                >
                                                    {[12, 18, 24, 30].map((m) => (
                                                        <option key={m} value={m}>{m} months</option>
                                                    ))}
                                                </select>
                                            </label>
                                        ) : item.unit !== "session" && item.unit !== "treatment" ? (
                                            <div className="mt-3 flex items-center justify-between">
                                                <span className="text-xs font-semibold text-navy-muted">
                                                    Quantity ({item.unit})
                                                </span>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        type="button"
                                                        aria-label="Decrease quantity"
                                                        onClick={() => updateSelection(item.id, { quantity: Math.max(1, item.quantity - 1) })}
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-clinical"
                                                    >
                                                        <Minus size={15} />
                                                    </button>
                                                    <span className="w-5 text-center font-bold tabular-nums">{item.quantity}</span>
                                                    <button
                                                        type="button"
                                                        aria-label="Increase quantity"
                                                        onClick={() => updateSelection(item.id, { quantity: Math.min(20, item.quantity + 1) })}
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-clinical"
                                                    >
                                                        <Plus size={15} />
                                                    </button>
                                                </div>
                                            </div>
                                        ) : null}
                                        <p className="mt-3 text-right text-sm font-bold text-teal">
                                            {money(item.total)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="rounded-xl border border-border-clinical bg-canvas p-5">
                        <div className="flex items-start gap-3">
                            <ShieldCheck className="mt-0.5 text-teal" size={21} />
                            <div>
                                <h3 className="font-bold text-navy">Insurance & Payment Options</h3>
                                <p className="mt-1 text-xs leading-5 text-navy-muted">
                                    Illustrative options only. Actual eligibility depends on your provider and clinic assessment.
                                </p>
                            </div>
                        </div>
                        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg bg-ice p-3">
                            <input
                                type="checkbox"
                                checked={insurance}
                                onChange={(e) => setInsurance(e.target.checked)}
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
                                onChange={(e) => setInstallments(Number(e.target.value))}
                                className="min-h-touch w-full rounded-lg border border-border-clinical bg-ice px-3 text-sm text-navy"
                            >
                                {[1, 3, 6, 9, 12].map((n) => (
                                    <option key={n} value={n}>{n === 1 ? "Pay in full" : `${n} monthly installments`}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                </section>

                <aside className="lg:col-span-4">
                    <div className="sticky top-28 rounded-xl border border-border-clinical bg-canvas p-5 shadow-sm">
                        <h2 className="text-lg font-bold text-navy">Your Estimate</h2>
                        <p className="mt-1 text-xs text-navy-muted">Illustrative quotation breakdown</p>

                        <div className="my-5 space-y-3">
                            {selectedTreatments.length === 0 ? (
                                <p className="rounded-lg bg-ice p-4 text-sm text-navy-muted">
                                    Select a treatment to see your estimated cost.
                                </p>
                            ) : selectedTreatments.map((item) => (
                                <div key={item.id} className="flex justify-between gap-3 text-sm">
                                    <span className="text-navy-muted">{item.name}</span>
                                    <span className="font-semibold tabular-nums text-navy">{money(item.total)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 border-t border-border-clinical pt-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-navy-muted">Subtotal</span>
                                <span className="font-semibold tabular-nums">{money(subtotal)}</span>
                            </div>
                            {insurance && (
                                <div className="flex justify-between text-emerald-700">
                                    <span>Illustrative adjustment</span>
                                    <span>-{money(insuranceDiscount)}</span>
                                </div>
                            )}
                            <div className="flex justify-between border-t border-border-clinical pt-3">
                                <span className="font-bold text-navy">Estimated Total</span>
                                <span className="text-xl font-bold tabular-nums text-teal">{money(total)}</span>
                            </div>
                            {installments > 1 && (
                                <div className="rounded-lg bg-mint p-3">
                                    <p className="text-xs text-teal">Estimated monthly amount</p>
                                    <p className="mt-1 text-lg font-bold tabular-nums text-teal">{money(monthly)}</p>
                                    <p className="text-xs text-teal">For {installments} months (demo calculation)</p>
                                </div>
                            )}
                        </div>

                        <Link
                            href={selectedTreatments.length
                                ? `/book?service=${encodeURIComponent(selectedTreatments[0].id)}`
                                : "/book"}
                            className="mt-6 flex min-h-touch items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-white transition hover:bg-teal-hover"
                        >
                            Continue to Booking <ArrowRight size={16} />
                        </Link>
                        <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-navy-muted">
                            <Info size={14} className="mt-0.5 shrink-0" />
                            This is not a confirmed quote. Final pricing requires clinical examination.
                        </p>
                    </div>
                </aside>
            </div>
        </main>
    );
}
