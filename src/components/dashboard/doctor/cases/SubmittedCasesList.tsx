"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Clock, Edit3, Loader2, Trash2, XCircle } from "lucide-react";
import {
  deleteDoctorCase,
  type CaseModerationStatus,
  type DoctorBeforeAfterCase,
} from "@/services/doctorCases";

interface SubmittedCasesListProps {
  cases: DoctorBeforeAfterCase[];
  loading: boolean;
  onEdit: (item: DoctorBeforeAfterCase) => void;
  onDeleted: () => Promise<void>;
}

const STATUS_BADGE: Record<
  CaseModerationStatus,
  { label: string; className: string; icon: React.ReactNode }
> = {
  Pending: {
    label: "Pending Review",
    className: "bg-amber-50 text-amber-800 border-amber-200",
    icon: <Clock className="h-3.5 w-3.5" />,
  },
  Approved: {
    label: "Approved & Published",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
  },
  Rejected: {
    label: "Rejected",
    className: "bg-rose-50 text-rose-700 border-rose-200",
    icon: <XCircle className="h-3.5 w-3.5" />,
  },
};

export function SubmittedCasesList({
  cases,
  loading,
  onEdit,
  onDeleted,
}: SubmittedCasesListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setError(null);
    try {
      await deleteDoctorCase(id);
      await onDeleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete case.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-[#0F2942]">
          My Submitted Clinical Cases ({cases.length})
        </h2>
        <p className="text-xs text-slate-500">
          Track Admin CMS moderation status and feedback for your Before/After submissions.
        </p>
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[1, 2].map((idx) => (
            <div
              key={idx}
              className="h-56 animate-pulse rounded-xl border border-slate-200 bg-slate-50"
            />
          ))}
        </div>
      ) : cases.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
          You have not submitted any Before/After clinical cases yet.
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {cases.map((item) => {
            const badge = STATUS_BADGE[item.status];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                    >
                      {badge.icon}
                      {badge.label}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Consent: {item.consentRefId}
                    </span>
                  </div>

                  {/* Paired 16:10 Images */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.beforeImageUrl}
                        alt={`${item.title} Before`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded bg-slate-900/75 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        Before
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.afterImageUrl}
                        alt={`${item.title} After`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded bg-[#0D9488]/90 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        After
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-[#0F2942]">{item.title}</h3>
                  {item.service && (
                    <p className="mt-0.5 text-xs font-medium text-[#0D9488]">
                      {item.service.name}
                    </p>
                  )}
                  {item.diagnosis && (
                    <p className="mt-1 text-xs text-slate-600">{item.diagnosis}</p>
                  )}

                  {item.procedureTags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.procedureTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.status === "Rejected" && item.moderationFeedback && (
                    <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-700">
                      <span className="font-semibold">Moderation Feedback:</span>{" "}
                      {item.moderationFeedback}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-[11px] text-slate-500">
                  <span>Submitted {new Date(item.createdAt).toLocaleDateString()}</span>
                  {item.status !== "Approved" && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === item.id}
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                      >
                        {deletingId === item.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Trash2 className="h-3 w-3" />
                        )}
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
