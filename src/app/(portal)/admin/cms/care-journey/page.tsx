"use client";

import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
    AlertCircle,
    Edit3,
    Loader2,
    Plus,
    RefreshCw,
    Save,
    ShieldCheck,
    Sparkles,
    Trash2,
} from "lucide-react";
import {
    createCareJourneyStep,
    createHygieneHighlight,
    deleteCareJourneyStep,
    deleteHygieneHighlight,
    getAdminCareJourney,
    saveCareJourneyConfig,
    updateCareJourneyStep,
    updateHygieneHighlight,
    type CareJourneyStepDto,
    type HygieneHighlightDto,
} from "@/services/adminCareJourney";
import { SelectDropdown } from "@/components/shared/SelectDropdown";

const ICON_OPTIONS = [
    { value: "CalendarCheck", label: "Calendar Check" },
    { value: "ScanLine", label: "Scan / Exam" },
    { value: "ClipboardCheck", label: "Treatment Plan" },
    { value: "ShieldCheck", label: "Shield / Safety" },
    { value: "Sparkles", label: "Recovery / Smile" },
];

export default function AdminCareJourneyCmsPage() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Section Config
    const [eyebrow, setEyebrow] = useState("Patient Care Journey & Sterilization");
    const [title, setTitle] = useState("Your Journey to a Healthier Smile");
    const [description, setDescription] = useState(
        "From your first appointment to personalized treatment and follow-up care, every step is designed around your comfort and safety.",
    );
    const [sectionActive, setSectionActive] = useState(true);
    const [savingConfig, setSavingConfig] = useState(false);

    // Steps & Highlights
    const [steps, setSteps] = useState<CareJourneyStepDto[]>([]);
    const [highlights, setHighlights] = useState<HygieneHighlightDto[]>([]);

    // Step Form
    const [editingStepId, setEditingStepId] = useState<string | null>(null);
    const [stepTitle, setStepTitle] = useState("");
    const [stepDesc, setStepDesc] = useState("");
    const [stepNumber, setStepNumber] = useState(1);
    const [stepIcon, setStepIcon] = useState("CalendarCheck");
    const [savingStep, setSavingStep] = useState(false);

    // Highlight Form
    const [editingHighlightId, setEditingHighlightId] = useState<string | null>(
        null,
    );
    const [hlTitle, setHlTitle] = useState("");
    const [hlDetail, setHlDetail] = useState("");
    const [hlOrder, setHlOrder] = useState(1);
    const [savingHl, setSavingHl] = useState(false);

    const loadAll = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAdminCareJourney();
            if (data.config) {
                setEyebrow(data.config.eyebrow);
                setTitle(data.config.title);
                setDescription(data.config.description);
                setSectionActive(data.config.isActive);
            }
            setSteps(data.steps);
            setHighlights(data.highlights);
            setStepNumber(data.steps.length + 1);
            setHlOrder(data.highlights.length + 1);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load Care Journey CMS.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadAll();
    }, [loadAll]);

    const handleSaveConfig = async (e: React.FormEvent) => {
        e.preventDefault();
        setSavingConfig(true);
        try {
            await saveCareJourneyConfig({
                eyebrow: eyebrow.trim(),
                title: title.trim(),
                description: description.trim(),
                isActive: sectionActive,
            });
            toast.success("Section settings saved.");
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Save failed.");
        } finally {
            setSavingConfig(false);
        }
    };

    const handleSaveStep = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!stepTitle.trim() || !stepDesc.trim()) {
            toast.error("Step title and description are required.");
            return;
        }
        setSavingStep(true);
        try {
            if (editingStepId) {
                await updateCareJourneyStep(editingStepId, {
                    title: stepTitle.trim(),
                    description: stepDesc.trim(),
                    step: stepNumber,
                    displayOrder: stepNumber,
                    iconName: stepIcon,
                });
                toast.success("Journey step updated.");
            } else {
                await createCareJourneyStep({
                    title: stepTitle.trim(),
                    description: stepDesc.trim(),
                    step: stepNumber,
                    displayOrder: stepNumber,
                    iconName: stepIcon,
                    isActive: true,
                });
                toast.success("Journey step added.");
            }
            setEditingStepId(null);
            setStepTitle("");
            setStepDesc("");
            await loadAll();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to save step.");
        } finally {
            setSavingStep(false);
        }
    };

    const handleSaveHighlight = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!hlTitle.trim() || !hlDetail.trim()) {
            toast.error("Highlight title and description are required.");
            return;
        }
        setSavingHl(true);
        try {
            if (editingHighlightId) {
                await updateHygieneHighlight(editingHighlightId, {
                    title: hlTitle.trim(),
                    detail: hlDetail.trim(),
                    displayOrder: hlOrder,
                });
                toast.success("Hygiene highlight updated.");
            } else {
                await createHygieneHighlight({
                    title: hlTitle.trim(),
                    detail: hlDetail.trim(),
                    displayOrder: hlOrder,
                    isActive: true,
                });
                toast.success("Hygiene highlight added.");
            }
            setEditingHighlightId(null);
            setHlTitle("");
            setHlDetail("");
            await loadAll();
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to save highlight.",
            );
        } finally {
            setSavingHl(false);
        }
    };

    return (
        <div className="space-y-6 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <Sparkles className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Care Journey &amp; Clinical Hygiene
                        </h1>
                        <p className="mt-0.5 text-sm text-navy-muted">
                            Manage the Homepage animated patient care timeline and sterilization standards.
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => void loadAll()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-canvas"
                >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {error}
                </div>
            )}

            {/* Section Settings */}
            <form
                onSubmit={handleSaveConfig}
                className="rounded-2xl border border-border-clinical bg-white p-5 shadow-xs sm:p-6"
            >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <h2 className="text-base font-bold text-navy">
                        Section Settings
                    </h2>
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy">
                        <input
                            type="checkbox"
                            checked={sectionActive}
                            onChange={(e) => setSectionActive(e.target.checked)}
                        />
                        Show Section on Homepage
                    </label>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-xs font-semibold text-navy">
                            Eyebrow Text *
                        </label>
                        <input
                            type="text"
                            value={eyebrow}
                            onChange={(e) => setEyebrow(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-xs font-semibold text-navy">
                            Section Title *
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                        />
                    </div>
                </div>
                <div className="mt-3">
                    <label className="mb-1 block text-xs font-semibold text-navy">
                        Section Description *
                    </label>
                    <textarea
                        rows={2}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full rounded-xl border border-border-clinical bg-canvas p-3 text-sm"
                    />
                </div>
                <div className="mt-4 flex justify-end">
                    <button
                        type="submit"
                        disabled={savingConfig || loading}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                    >
                        {savingConfig ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                            <Save className="h-3.5 w-3.5" />
                        )}
                        Save Settings
                    </button>
                </div>
            </form>

            {/* Care Journey Steps */}
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-border-clinical bg-white p-5 shadow-xs sm:p-6">
                    <h2 className="border-b border-slate-100 pb-3 text-base font-bold text-navy">
                        Care Journey Steps ({steps.length})
                    </h2>

                    <form onSubmit={handleSaveStep} className="mt-4 space-y-3 text-xs">
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block font-semibold text-navy">
                                    Step # / Order
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    value={stepNumber}
                                    onChange={(e) =>
                                        setStepNumber(Number(e.target.value))
                                    }
                                    className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm tabular-nums"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block font-semibold text-navy">
                                    Icon
                                </label>
                                <SelectDropdown
                                    value={stepIcon}
                                    onChange={setStepIcon}
                                    options={ICON_OPTIONS}
                                />
                            </div>
                        </div>
                        <input
                            type="text"
                            value={stepTitle}
                            onChange={(e) => setStepTitle(e.target.value)}
                            placeholder="Step Title (e.g. Book Your Appointment)"
                            className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                        />
                        <textarea
                            rows={2}
                            value={stepDesc}
                            onChange={(e) => setStepDesc(e.target.value)}
                            placeholder="Step description..."
                            className="w-full rounded-xl border border-border-clinical bg-canvas p-3 text-sm"
                        />
                        <div className="flex justify-end gap-2">
                            {editingStepId && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingStepId(null);
                                        setStepTitle("");
                                        setStepDesc("");
                                    }}
                                    className="rounded-xl border border-slate-200 px-3 py-1.5 font-semibold text-slate-600"
                                >
                                    Cancel
                                </button>
                            )}
                            <button
                                type="submit"
                                disabled={savingStep}
                                className="inline-flex items-center gap-1 rounded-xl bg-navy px-4 py-2 font-semibold text-white hover:bg-navy/90 disabled:opacity-60"
                            >
                                <Plus className="h-3.5 w-3.5" />
                                {editingStepId ? "Update Step" : "Add Step"}
                            </button>
                        </div>
                    </form>

                    <div className="mt-5 space-y-2.5">
                        {steps.map((s) => (
                            <div
                                key={s.id}
                                className="flex items-start justify-between gap-3 rounded-xl border border-border-clinical bg-canvas p-3.5 text-xs"
                            >
                                <div>
                                    <p className="font-bold text-navy">
                                        Step {String(s.step).padStart(2, "0")}:{" "}
                                        {s.title}
                                    </p>
                                    <p className="mt-1 text-navy-muted">
                                        {s.description}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await updateCareJourneyStep(s.id, {
                                                isActive: !s.isActive,
                                            });
                                            await loadAll();
                                        }}
                                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                            s.isActive
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-slate-200 text-slate-600"
                                        }`}
                                    >
                                        {s.isActive ? "Active" : "Hidden"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingStepId(s.id);
                                            setStepTitle(s.title);
                                            setStepDesc(s.description);
                                            setStepNumber(s.step);
                                            setStepIcon(s.iconName);
                                        }}
                                        className="rounded p-1 text-navy hover:bg-white"
                                    >
                                        <Edit3 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await deleteCareJourneyStep(s.id);
                                            toast.success("Step deleted.");
                                            await loadAll();
                                        }}
                                        className="rounded p-1 text-rose-600 hover:bg-rose-50"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Clinical Hygiene Highlights */}
                <div className="rounded-2xl border border-border-clinical bg-white p-5 shadow-xs sm:p-6">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                        <ShieldCheck className="h-4 w-4 text-teal" />
                        <h2 className="text-base font-bold text-navy">
                            Clinical Hygiene Highlights ({highlights.length})
                        </h2>
                    </div>

                    <form
                        onSubmit={handleSaveHighlight}
                        className="mt-4 space-y-3 text-xs"
                    >
                        <div className="grid grid-cols-3 gap-3">
                            <div className="col-span-2">
                                <input
                                    type="text"
                                    value={hlTitle}
                                    onChange={(e) => setHlTitle(e.target.value)}
                                    placeholder="Highlight Title (e.g. Instrument Sterilization)"
                                    className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm"
                                />
                            </div>
                            <input
                                type="number"
                                min={1}
                                value={hlOrder}
                                onChange={(e) => setHlOrder(Number(e.target.value))}
                                placeholder="Order"
                                className="w-full rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm tabular-nums"
                            />
                        </div>
                        <textarea
                            rows={2}
                            value={hlDetail}
                            onChange={(e) => setHlDetail(e.target.value)}
                            placeholder="Hygiene standard detail..."
                            className="w-full rounded-xl border border-border-clinical bg-canvas p-3 text-sm"
                        />
                        <div className="flex justify-end gap-2">
                            {editingHighlightId && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingHighlightId(null);
                                        setHlTitle("");
                                        setHlDetail("");
                                    }}
                                    className="rounded-xl border border-slate-200 px-3 py-1.5 font-semibold text-slate-600"
                                >
                                    Cancel
                                </button>
                            )}
                            <button
                                type="submit"
                                disabled={savingHl}
                                className="inline-flex items-center gap-1 rounded-xl bg-teal px-4 py-2 font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
                            >
                                <Plus className="h-3.5 w-3.5" />
                                {editingHighlightId
                                    ? "Update Highlight"
                                    : "Add Highlight"}
                            </button>
                        </div>
                    </form>

                    <div className="mt-5 space-y-2.5">
                        {highlights.map((h) => (
                            <div
                                key={h.id}
                                className="flex items-start justify-between gap-3 rounded-xl border border-border-clinical bg-canvas p-3.5 text-xs"
                            >
                                <div>
                                    <p className="font-bold text-navy">
                                        {h.title}
                                    </p>
                                    <p className="mt-1 text-navy-muted">
                                        {h.detail}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await updateHygieneHighlight(h.id, {
                                                isActive: !h.isActive,
                                            });
                                            await loadAll();
                                        }}
                                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                            h.isActive
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-slate-200 text-slate-600"
                                        }`}
                                    >
                                        {h.isActive ? "Active" : "Hidden"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingHighlightId(h.id);
                                            setHlTitle(h.title);
                                            setHlDetail(h.detail);
                                            setHlOrder(h.displayOrder);
                                        }}
                                        className="rounded p-1 text-navy hover:bg-white"
                                    >
                                        <Edit3 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await deleteHygieneHighlight(h.id);
                                            toast.success("Highlight deleted.");
                                            await loadAll();
                                        }}
                                        className="rounded p-1 text-rose-600 hover:bg-rose-50"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
