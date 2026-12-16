"use client";

import { useMemo, useState } from "react";
import { ClipboardCheck } from "lucide-react";
import CaseModerationFilters from "@/components/dashboard/admin/cms/cases/CaseModerationFilters";
import CaseModerationStats from "@/components/dashboard/admin/cms/cases/CaseModerationStats";
import CaseModerationTable, {
    type AdminModeratedCase,
    type ModerationStatus,
} from "@/components/dashboard/admin/cms/cases/CaseModerationTable";
import CaseReviewModal from "@/components/dashboard/admin/cms/cases/CaseReviewModal";
import { BEFORE_AFTER_CASES } from "@/data/cases";
import { DOCTORS } from "@/data/doctors";

const INITIAL_CASES: AdminModeratedCase[] = BEFORE_AFTER_CASES.map(
    (item, idx) => {
        const doctor = DOCTORS.find((d) => d.slug === item.doctorSlug);
        const status: ModerationStatus =
            idx < 2 ? "Approved" : idx === 2 ? "Pending" : idx === 3 ? "Pending" : "Rejected";

        return {
            ...item,
            doctorName: doctor?.name ?? "Demo Specialist",
            submittedAtLabel: `Demo Submission • Dec ${10 + idx}, 2026`,
            moderationStatus: status,
            isEligibleForPublic: status === "Approved",
            consentVerified: status === "Approved",
            alignmentVerified: status === "Approved",
            moderationFeedback:
                status === "Rejected"
                    ? "Sample rejection note: Re-upload after frame with matching 16:10 crop."
                    : "",
        };
    },
);

export default function AdminCasesModerationPage() {
    const [cases, setCases] = useState<AdminModeratedCase[]>(INITIAL_CASES);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [category, setCategory] = useState("All");

    const [reviewingCase, setReviewingCase] =
        useState<AdminModeratedCase | null>(null);
    const [notice, setNotice] = useState("");

    const filteredCases = useMemo(() => {
        const query = search.trim().toLowerCase();

        return cases.filter((item) => {
            const matchesSearch =
                !query ||
                item.title.toLowerCase().includes(query) ||
                item.demoConsentRefId.toLowerCase().includes(query) ||
                item.diagnosis.toLowerCase().includes(query) ||
                item.doctorName.toLowerCase().includes(query);

            const matchesStatus =
                status === "All" || item.moderationStatus === status;

            const matchesCategory =
                category === "All" || item.category === category;

            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [cases, search, status, category]);

    const stats = useMemo(
        () => ({
            total: cases.length,
            pending: cases.filter((c) => c.moderationStatus === "Pending")
                .length,
            approved: cases.filter((c) => c.moderationStatus === "Approved")
                .length,
            rejected: cases.filter((c) => c.moderationStatus === "Rejected")
                .length,
        }),
        [cases],
    );

    const handleModerate = (
        id: string,
        nextStatus: ModerationStatus,
        consentVerified: boolean,
        alignmentVerified: boolean,
        feedback: string,
    ) => {
        setCases((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          moderationStatus: nextStatus,
                          isEligibleForPublic: nextStatus === "Approved",
                          consentVerified,
                          alignmentVerified,
                          moderationFeedback: feedback,
                      }
                    : item,
            ),
        );
        setNotice(
            `Case updated to "${nextStatus}" in mock state.${
                nextStatus === "Approved"
                    ? " Marked eligible for public /cases."
                    : ""
            }`,
        );
    };

    return (
        <div className="space-y-7">
            {/* Page Header */}
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <ClipboardCheck className="size-5" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-navy">
                        Before &amp; After Case Moderation
                    </h1>
                    <p className="mt-0.5 text-sm text-navy-muted">
                        Verify patient consent IDs and 16:10 visual alignment
                        before approving cases for /cases (Mock UI).
                    </p>
                </div>
            </div>

            {notice && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <p>{notice}</p>
                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        className="font-semibold"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Stats */}
            <CaseModerationStats
                total={stats.total}
                pending={stats.pending}
                approved={stats.approved}
                rejected={stats.rejected}
            />

            {/* Filters & Table */}
            <section className="space-y-4">
                <CaseModerationFilters
                    search={search}
                    onSearchChange={setSearch}
                    status={status}
                    onStatusChange={setStatus}
                    category={category}
                    onCategoryChange={setCategory}
                />

                <CaseModerationTable
                    cases={filteredCases}
                    onReview={(item) => setReviewingCase(item)}
                />
            </section>

            <CaseReviewModal
                key={reviewingCase?.id ?? "closed"}
                isOpen={Boolean(reviewingCase)}
                caseItem={reviewingCase}
                onClose={() => setReviewingCase(null)}
                onModerate={handleModerate}
            />
        </div>
    );
}
