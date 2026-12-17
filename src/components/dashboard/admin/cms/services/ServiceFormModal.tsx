
"use client";

import { useState } from "react";
import { Plus, Save, Trash2, X } from "lucide-react";

import type { AdminDentalService } from "@/components/dashboard/admin/cms/services/ServicesTable";
import type {
    CalculatorMaterialTier,
    ServiceCategory,
} from "@/types/clinic";

interface ServiceFormModalProps {
    isOpen: boolean;
    editingService: AdminDentalService | null;
    onClose: () => void;
    onSave: (service: AdminDentalService) => Promise<void>;
}

const CATEGORIES: ServiceCategory[] = [
    "Preventive",
    "Cosmetic",
    "Implants",
    "Orthodontics",
    "Endodontics",
    "Pediatric",
    "Emergency",
];

function slugify(value: string) {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}

export default function ServiceFormModal({
    isOpen,
    editingService,
    onClose,
    onSave,
}: ServiceFormModalProps) {
    const [name, setName] = useState(editingService?.name ?? "");
    const [slug, setSlug] = useState(editingService?.slug ?? "");
    const [category, setCategory] = useState<ServiceCategory>(
        editingService?.category ?? "Preventive",
    );
    const [shortDescription, setShortDescription] = useState(
        editingService?.shortDescription ?? "",
    );
    const [durationMins, setDurationMins] = useState<number>(
        editingService?.durationMins ?? 30,
    );

    const [basePrice, setBasePrice] = useState<number>(
        editingService?.basePrice ?? 100,
    );

    const [depositRequired, setDepositRequired] = useState<number>(
        editingService?.depositRequired ?? 0,
    );

    const [bufferMins, setBufferMins] = useState<number>(
        editingService?.bufferMins ?? 10,
    );
    const [isActive, setIsActive] = useState(
        editingService?.isActive ?? true,
    );
    const [isCalculatorEnabled, setIsCalculatorEnabled] = useState(
        editingService?.isCalculatorEnabled ?? true,
    );

    const [supportsQuantity, setSupportsQuantity] = useState(
        editingService?.calculatorMeta.supportsQuantity ?? true,
    );
    const [unitLabel, setUnitLabel] = useState(
        editingService?.calculatorMeta.unitLabel ?? "Tooth",
    );
    const [maxQuantity, setMaxQuantity] = useState<number>(
        editingService?.calculatorMeta.maxQuantity ?? 4,
    );
    const [supportsOrthoDuration, setSupportsOrthoDuration] = useState(
        editingService?.calculatorMeta.supportsOrthoDuration ?? false,
    );
    const [materialTiers, setMaterialTiers] = useState<
        CalculatorMaterialTier[]
    >(editingService?.calculatorMeta.materialTiers ?? []);

    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    if (!isOpen) return null;

    const handleAddTier = () => {
        setMaterialTiers((prev) => [
            ...prev,
            {
                id: `tier-${Date.now()}`,
                label: "Standard Material",
                priceMultiplier: 1,
            },
        ]);
    };

    const handleTierChange = (
        index: number,
        field: "label" | "priceMultiplier",
        value: string | number,
    ) => {
        setMaterialTiers((prev) =>
            prev.map((tier, idx) =>
                idx === index ? { ...tier, [field]: value } : tier,
            ),
        );
    };

    const handleRemoveTier = (index: number) => {
        setMaterialTiers((prev) =>
            prev.filter((_, idx) => idx !== index),
        );
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isSaving) return;

        setError("");

        const finalSlug = slug.trim() || slugify(name);

        if (!name.trim() || !finalSlug || !shortDescription.trim()) {
            setError(
                "Service name, slug, and short description are required.",
            );
            return;
        }

        if (
            durationMins <= 0 ||
            bufferMins < 0 ||
            basePrice < 0 ||
            depositRequired < 0
        ) {
            setError(
                "Duration must be positive and pricing cannot be negative.",
            );
            return;
        }

        if (depositRequired > basePrice) {
            setError("Deposit cannot be greater than the base price.");
            return;
        }

        if (supportsQuantity && maxQuantity < 1) {
            setError("Maximum quantity must be at least 1.");
            return;
        }

        if (
            materialTiers.some(
                (tier) =>
                    !tier.label.trim() || tier.priceMultiplier <= 0,
            )
        ) {
            setError(
                "Each material tier needs a label and a positive price multiplier.",
            );
            return;
        }

        const nextService: AdminDentalService = {
            id: editingService?.id ?? "",
            slug: finalSlug,
            name: name.trim(),
            category,
            shortDescription: shortDescription.trim(),
            overview:
                editingService?.overview ?? shortDescription.trim(),
            anesthesiaNote:
                editingService?.anesthesiaNote ??
                "Clinical comfort protocol configured per procedure.",
            durationMins,
            bufferMins,
            basePrice,
            depositRequired,
            iconName: editingService?.iconName ?? "Stethoscope",
            symptoms: editingService?.symptoms ?? [],
            steps: editingService?.steps ?? [],
            faqs: editingService?.faqs ?? [],
            contraindications:
                editingService?.contraindications ?? [],
            postOpSummary:
                editingService?.postOpSummary ??
                "Follow standard post-procedure care guidance.",
            isActive,
            isCalculatorEnabled,
            calculatorMeta: {
                supportsQuantity,
                unitLabel: unitLabel.trim() || "Visit",
                maxQuantity: Math.max(1, maxQuantity),
                materialTiers:
                    materialTiers.length > 0
                        ? materialTiers
                        : undefined,
                supportsOrthoDuration,
                orthoDurationsMonths: supportsOrthoDuration
                    ? editingService?.calculatorMeta
                        .orthoDurationsMonths ?? [6, 12, 18]
                    : undefined,
            },
        };

        try {
            setIsSaving(true);
            await onSave(nextService);
            onClose();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to save dental service.",
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (
                    e.target === e.currentTarget &&
                    !isSaving
                ) {
                    onClose();
                }
            }}
        >
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-navy">
                            {editingService
                                ? "Edit Dental Service"
                                : "Add Dental Service"}
                        </h2>

                        <p className="mt-1 text-xs text-navy-muted">
                            Configure treatment duration, base pricing,
                            deposit, and Cost Calculator variables.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSaving}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-navy-muted hover:bg-ice hover:text-navy disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 p-6"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Service Name *
                            </span>

                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);

                                    if (!editingService) {
                                        setSlug(slugify(e.target.value));
                                    }
                                }}
                                placeholder="e.g., Zirconia Crown Placement"
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                URL Slug *
                            </span>

                            <input
                                type="text"
                                required
                                value={slug}
                                onChange={(e) =>
                                    setSlug(slugify(e.target.value))
                                }
                                placeholder="zirconia-crown-placement"
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Specialty Category
                            </span>

                            <select
                                value={category}
                                onChange={(e) =>
                                    setCategory(
                                        e.target.value as ServiceCategory,
                                    )
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Chair Duration (mins)
                            </span>

                            <input
                                type="number"
                                min={1}
                                value={durationMins}
                                onChange={(e) =>
                                    setDurationMins(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Buffer Time (mins)
                            </span>

                            <input
                                type="number"
                                min={0}
                                value={bufferMins}
                                onChange={(e) =>
                                    setBufferMins(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Base Price ($)
                            </span>

                            <input
                                type="number"
                                min={0}
                                value={basePrice}
                                onChange={(e) =>
                                    setBasePrice(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Booking Deposit ($)
                            </span>

                            <input
                                type="number"
                                min={0}
                                value={depositRequired}
                                onChange={(e) =>
                                    setDepositRequired(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-navy">
                            Short Description *
                        </span>

                        <textarea
                            rows={2}
                            required
                            value={shortDescription}
                            onChange={(e) =>
                                setShortDescription(e.target.value)
                            }
                            placeholder="Brief clinical summary displayed on service cards..."
                            className="w-full rounded-xl border border-border-clinical bg-canvas p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    {/* Cost Calculator Pricing Variables */}
                    <div className="space-y-4 rounded-xl border border-border-clinical bg-ice p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h3 className="text-sm font-bold text-navy">
                                Cost Calculator Pricing Variables
                            </h3>

                            <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                                <input
                                    type="checkbox"
                                    checked={isActive}
                                    onChange={(e) =>
                                        setIsActive(e.target.checked)
                                    }
                                    className="size-4 accent-teal"
                                />
                                Published / Active
                            </label>
                        </div>

                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                            <input
                                type="checkbox"
                                checked={isCalculatorEnabled}
                                onChange={(e) =>
                                    setIsCalculatorEnabled(e.target.checked)
                                }
                                className="size-4 accent-teal"
                            />
                            Enable Cost Calculator for this service
                        </label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <label className="block">
                                <span className="mb-1 block text-xs font-medium text-navy-muted">
                                    Unit Label
                                </span>

                                <input
                                    type="text"
                                    value={unitLabel}
                                    onChange={(e) =>
                                        setUnitLabel(e.target.value)
                                    }
                                    placeholder="Teeth / Implants / Visit"
                                    className="h-10 w-full rounded-lg border border-border-clinical bg-white px-3 text-xs text-navy outline-none focus:border-teal"
                                />
                            </label>

                            <label className="block">
                                <span className="mb-1 block text-xs font-medium text-navy-muted">
                                    Max Quantity
                                </span>

                                <input
                                    type="number"
                                    min={1}
                                    max={32}
                                    value={maxQuantity}
                                    onChange={(e) =>
                                        setMaxQuantity(Number(e.target.value))
                                    }
                                    disabled={!supportsQuantity}
                                    className="h-10 w-full rounded-lg border border-border-clinical bg-white px-3 text-xs text-navy tabular-nums outline-none focus:border-teal disabled:opacity-50"
                                />
                            </label>

                            <div className="flex flex-col justify-end gap-2 text-xs font-medium text-navy">
                                <label className="inline-flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={supportsQuantity}
                                        onChange={(e) =>
                                            setSupportsQuantity(e.target.checked)
                                        }
                                        className="size-4 accent-teal"
                                    />
                                    Supports Quantity
                                </label>

                                <label className="inline-flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={supportsOrthoDuration}
                                        onChange={(e) =>
                                            setSupportsOrthoDuration(
                                                e.target.checked,
                                            )
                                        }
                                        className="size-4 accent-teal"
                                    />
                                    Ortho Duration Split
                                </label>
                            </div>
                        </div>

                        {/* Material Tiers */}
                        <div className="space-y-2 border-t border-border-clinical pt-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-navy">
                                    Material / Treatment Tiers
                                </span>

                                <button
                                    type="button"
                                    onClick={handleAddTier}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
                                >
                                    <Plus className="size-3.5" />
                                    Add Tier
                                </button>
                            </div>

                            {materialTiers.map((tier, idx) => (
                                <div
                                    key={tier.id}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <input
                                        type="text"
                                        value={tier.label}
                                        onChange={(e) =>
                                            handleTierChange(
                                                idx,
                                                "label",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Tier label (e.g., Zirconia)"
                                        className="h-9 flex-1 rounded-lg border border-border-clinical bg-white px-3 text-xs text-navy outline-none focus:border-teal"
                                    />

                                    <input
                                        type="number"
                                        step="0.05"
                                        min="0.1"
                                        value={tier.priceMultiplier}
                                        onChange={(e) =>
                                            handleTierChange(
                                                idx,
                                                "priceMultiplier",
                                                Number(e.target.value),
                                            )
                                        }
                                        className="h-9 w-24 rounded-lg border border-border-clinical bg-white px-3 text-xs text-navy tabular-nums outline-none focus:border-teal"
                                    />

                                    <span className="text-xs text-navy-muted tabular-nums">
                                        × = $
                                        {Math.round(
                                            basePrice * tier.priceMultiplier,
                                        )}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleRemoveTier(idx)
                                        }
                                        aria-label="Remove tier"
                                        className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                                    >
                                        <Trash2 className="size-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSaving}
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSaving ? (
                                <>
                                    <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save className="size-4" />
                                    {editingService
                                        ? "Save Changes"
                                        : "Create Service"}
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
