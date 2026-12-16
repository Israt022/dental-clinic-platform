import Image from "next/image";
import {
    CheckCircle2,
    ClipboardCheck,
    Clock,
    Eye,
    ShieldCheck,
    XCircle,
} from "lucide-react";
import type { BeforeAfterCase } from "@/types/clinic";

export type ModerationStatus = "Pending" | "Approved" | "Rejected";

export interface AdminModeratedCase extends BeforeAfterCase {
    doctorName: string;
    submittedAtLabel: string;
    moderationStatus: ModerationStatus;
    isEligibleForPublic: boolean;
    consentVerified: boolean;
    alignmentVerified: boolean;
    moderationFeedback: string;
}

interface CaseModerationTableProps {
    cases: AdminModeratedCase[];
    onReview: (item: AdminModeratedCase) => void;
}

export default function CaseModerationTable({
    cases,
    onReview,
}: CaseModerationTableProps) {
    if (cases.length === 0) {
        return (
            <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                <ClipboardCheck className="mx-auto size-10 text-navy-muted" />
                <h3 className="mt-4 font-semibold text-navy">
                    No cases match your filters
                </h3>
                <p className="mt-1 text-sm text-navy-muted">
                    Try adjusting your search or moderation status filter.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] text-left">
                    <thead className="bg-ice/70">
                        <tr className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                            <th className="px-6 py-4">16:10 Pair</th>
                            <th className="px-6 py-4">Case &amp; Doctor</th>
                            <th className="px-6 py-4">Consent Reference ID</th>
                            <th className="px-6 py-4">Moderation Status</th>
                            <th className="px-6 py-4">Public Eligibility</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-border-clinical">
                        {cases.map((item) => (
                            <tr
                                key={item.id}
                                className="transition-colors hover:bg-ice/30"
                            >
                                {/* 16:10 Before / After Preview Pair */}
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="relative aspect-[16/10] w-20 overflow-hidden rounded-lg border border-border-clinical bg-ice">
                                            <Image
                                                src="/images/cases/smile-before.jpg"
                                                alt={`Before preview for ${item.title}`}
                                                fill
                                                sizes="80px"
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="relative aspect-[16/10] w-20 overflow-hidden rounded-lg border border-border-clinical bg-mint">
                                            <Image
                                                src="/images/cases/smile-after.jpg"
                                                alt={`After preview for ${item.title}`}
                                                fill
                                                sizes="80px"
                                                className="object-cover"
                                            />
                                        </div>
                                    </div>
                                </td>

                                {/* Case & Doctor */}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <span className="inline-flex rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                                            {item.category}
                                        </span>
                                        <p className="font-semibold text-navy">
                                            {item.title}
                                        </p>
                                        <p className="text-xs text-navy-muted">
                                            {item.doctorName} •{" "}
                                            {item.treatmentTime}
                                        </p>
                                    </div>
                                </td>

                                {/* Consent Reference ID */}
                                <td className="px-6 py-4 text-xs">
                                    <p className="inline-flex items-center gap-1.5 font-semibold text-navy tabular-nums">
                                        <ShieldCheck
                                            className={`size-4 ${
                                                item.consentVerified
                                                    ? "text-emerald-700"
                                                    : "text-amber"
                                            }`}
                                        />
                                        {item.demoConsentRefId}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-navy-muted">
                                        {item.consentVerified
                                            ? "Consent Verified"
                                            : "Needs Verification"}
                                    </p>
                                </td>

                                {/* Moderation Status */}
                                <td className="px-6 py-4">
                                    {item.moderationStatus === "Approved" && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                            <CheckCircle2 className="size-3.5" />
                                            Approved
                                        </span>
                                    )}
                                    {item.moderationStatus === "Pending" && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/10 px-3 py-1 text-xs font-semibold text-amber">
                                            <Clock className="size-3.5" />
                                            Pending
                                        </span>
                                    )}
                                    {item.moderationStatus === "Rejected" && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                                            <XCircle className="size-3.5" />
                                            Rejected
                                        </span>
                                    )}
                                </td>

                                {/* Public Eligibility */}
                                <td className="px-6 py-4 text-xs">
                                    {item.isEligibleForPublic ? (
                                        <span className="inline-flex items-center gap-1 font-semibold text-teal">
                                            <Eye className="size-3.5" />
                                            Eligible for /cases
                                        </span>
                                    ) : (
                                        <span className="text-navy-muted">
                                            Not published
                                        </span>
                                    )}
                                </td>

                                {/* Review Button */}
                                <td className="px-6 py-4 text-right">
                                    <button
                                        type="button"
                                        onClick={() => onReview(item)}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                                    >
                                        Review Case
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-border-clinical px-6 py-3">
                <p className="text-xs text-navy-muted">
                    Showing {cases.length} submitted case
                    {cases.length !== 1 ? "s" : ""} (Mock Data — only Approved
                    cases are eligible for /cases)
                </p>
            </div>
        </div>
    );
}
