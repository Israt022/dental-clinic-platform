"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, X, XCircle } from "lucide-react";
import type {
    AdminModeratedCase,
    ModerationStatus,
} from "@/components/dashboard/admin/cms/cases/CaseModerationTable";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";

interface CaseReviewModalProps {
    isOpen: boolean;
    caseItem: AdminModeratedCase | null;
    onClose: () => void;
    onModerate: (
        id: string,
        status: ModerationStatus,
        consentVerified: boolean,
        alignmentVerified: boolean,
        feedback: string,
    ) => void;
}

export default function CaseReviewModal({
    isOpen,
    caseItem,
    onClose,
    onModerate,
}: CaseReviewModalProps) {
    const [consentVerified, setConsentVerified] = useState(
        caseItem?.consentVerified ?? false,
    );
    const [alignmentVerified, setAlignmentVerified] = useState(
        caseItem?.alignmentVerified ?? false,
    );
    const [feedback, setFeedback] = useState(
        caseItem?.moderationFeedback ?? "",
    );
    const [error, setError] = useState("");

    if (!isOpen || !caseItem) return null;

    const handleApprove = () => {
        setError("");
        if (!consentVerified || !alignmentVerified) {
            setError(
                "Both Consent Reference ID and 16:10 visual alignment must be verified before approving for /cases.",
            );
            return;
        }
        onModerate(
            caseItem.id,
            "Approved",
            consentVerified,
            alignmentVerified,
            feedback.trim(),
        );
        onClose();
    };

    const handleReject = () => {
        setError("");
        if (!feedback.trim()) {
            setError(
                "Please provide moderation feedback explaining why the case is rejected.",
            );
            return;
        }
        onModerate(
            caseItem.id,
            "Rejected",
            consentVerified,
            alignmentVerified,
            feedback.trim(),
        );
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-navy">
                            Review Clinical Case Submission
                        </h2>
                        <p className="mt-0.5 text-xs text-navy-muted">
                            Verify patient consent reference ID and 16:10 parity
                            alignment before public publication (Mock UI).
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close review modal"
                        className="rounded-lg p-2 text-navy-muted hover:bg-ice hover:text-navy"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="space-y-6 p-6">
                    {/* Side-by-Side 16:10 Parity Check + Interactive Slider */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="space-y-3 lg:col-span-7">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                                Interactive 16:10 Alignment Slider
                            </h3>
                            <BeforeAfterSlider item={caseItem} />
                        </div>

                        <div className="space-y-4 lg:col-span-5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                                Side-by-Side 16:10 Frames
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-clinical bg-ice">
                                        <Image
                                            src="/images/cases/smile-before.jpg"
                                            alt="Before frame"
                                            fill
                                            sizes="200px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="mt-1 block text-center text-[11px] font-semibold text-navy-muted">
                                        Before (16:10)
                                    </span>
                                </div>
                                <div>
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-clinical bg-mint">
                                        <Image
                                            src="/images/cases/smile-after.jpg"
                                            alt="After frame"
                                            fill
                                            sizes="200px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="mt-1 block text-center text-[11px] font-semibold text-teal">
                                        After (16:10)
                                    </span>
                                </div>
                            </div>

                            {/* Case Details */}
                            <div className="space-y-2 rounded-xl border border-border-clinical bg-ice p-4 text-xs">
                                <p>
                                    <span className="text-navy-muted">
                                        Submitted By:{" "}
                                    </span>
                                    <strong className="text-navy">
                                        {caseItem.doctorName}
                                    </strong>
                                </p>
                                <p>
                                    <span className="text-navy-muted">
                                        Diagnosis:{" "}
                                    </span>
                                    <strong className="text-navy">
                                        {caseItem.diagnosis}
                                    </strong>
                                </p>
                                <p>
                                    <span className="text-navy-muted">
                                        Consent Ref ID:{" "}
                                    </span>
                                    <strong className="text-navy tabular-nums">
                                        {caseItem.demoConsentRefId}
                                    </strong>
                                </p>
                                <p>
                                    <span className="text-navy-muted">
                                        Submitted:{" "}
                                    </span>
                                    <strong className="text-navy">
                                        {caseItem.submittedAtLabel}
                                    </strong>
                                </p>
                            </div>

                            {/* Mandatory Verification Checkboxes */}
                            <div className="space-y-2.5">
                                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border-clinical bg-white p-3 text-xs">
                                    <input
                                        type="checkbox"
                                        checked={consentVerified}
                                        onChange={(e) =>
                                            setConsentVerified(e.target.checked)
                                        }
                                        className="mt-0.5 size-4 accent-teal"
                                    />
                                    <span>
                                        <strong className="flex items-center gap-1 text-navy">
                                            <ShieldCheck className="size-3.5 text-emerald-700" />
                                            Verify Patient Consent ID (
                                            {caseItem.demoConsentRefId})
                                        </strong>
                                        <span className="mt-0.5 block text-navy-muted">
                                            Confirm written media consent
                                            reference is valid.
                                        </span>
                                    </span>
                                </label>

                                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border-clinical bg-white p-3 text-xs">
                                    <input
                                        type="checkbox"
                                        checked={alignmentVerified}
                                        onChange={(e) =>
                                            setAlignmentVerified(
                                                e.target.checked,
                                            )
                                        }
                                        className="mt-0.5 size-4 accent-teal"
                                    />
                                    <span>
                                        <strong className="text-navy">
                                            Verify 16:10 Visual Parity &amp;
                                            Lighting
                                        </strong>
                                        <span className="mt-0.5 block text-navy-muted">
                                            Confirm angle, crop, and lighting
                                            match between frames.
                                        </span>
                                    </span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Moderation Feedback */}
                    <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-navy">
                            Moderation Feedback (Required when rejecting)
                        </span>
                        <textarea
                            rows={2}
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Add clinical alignment notes or rejection reason for the submitting dentist..."
                            className="w-full rounded-xl border border-border-clinical bg-canvas p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col-reverse gap-3 border-t border-border-clinical pt-4 sm:flex-row sm:justify-between">
                        <button
                            type="button"
                            onClick={onClose}
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice"
                        >
                            Cancel
                        </button>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={handleReject}
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rose-50 px-5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                            >
                                <XCircle className="size-4" />
                                Reject Case
                            </button>
                            <button
                                type="button"
                                onClick={handleApprove}
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition hover:bg-teal-hover"
                            >
                                <CheckCircle2 className="size-4" />
                                Approve for /cases
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
